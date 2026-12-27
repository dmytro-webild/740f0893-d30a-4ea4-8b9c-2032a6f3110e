"use client";

import { useEffect, useId, useRef, useState } from "react";

export type MarketLocation = {
  id: string;
  name: string;
  lat: number;
  lng: number;
  kind: "home" | "target";
  label: string;
  note: string;
};

type GlobeLocationProps = {
  locations: MarketLocation[];
  heading?: string;
  subheading?: string;
  ariaLabel?: string;
  className?: string;
};

type GeoRing = [number, number][];
type GeoFeature = {
  geometry?: {
    type?: string;
    coordinates?: unknown;
  };
};
type GeoCollection = {
  features?: GeoFeature[];
};

type CompiledRing = {
  // Packed unit-sphere xyz coordinates: [x0, y0, z0, x1, y1, z1, ...]
  pts: Float32Array;
  // Bounding center on unit sphere + max chord/cosine extent for O(1) back-face culling
  cx: number;
  cy: number;
  cz: number;
  minCos: number;
};

const DEG = Math.PI / 180;
const TAU = Math.PI * 2;
const MAX_LAT = 68;
const MIN_LAT = -60;

const wrapLngDelta = (from: number, to: number) => ((to - from + 540) % 360) - 180;

const toUnit = (lat: number, lng: number): [number, number, number] => {
  const phi = lat * DEG;
  const lam = lng * DEG;
  const c = Math.cos(phi);
  return [c * Math.sin(lam), Math.sin(phi), c * Math.cos(lam)];
};

const compileRings = (collection: GeoCollection): CompiledRing[] => {
  const out: CompiledRing[] = [];
  const pushRing = (raw: GeoRing) => {
    if (!raw || raw.length < 4) return;
    // Detect Antarctica-style antimeridian slit down to the South Pole so we drop the zero-width detour
    const touchesBothAntimeridians =
      raw.some(([lng]) => lng >= 179.99) && raw.some(([lng]) => lng <= -179.99);

    // Light angular decimation keeps coastlines crisp while cutting vertex load drastically
    const sampled: [number, number, number][] = [];
    let prevLng = 999;
    let prevLat = 999;
    let prevUnit: [number, number, number] | null = null;
    const minStepDeg = 0.55;
    for (let i = 0; i < raw.length; i++) {
      const [lng, lat] = raw[i];
      if (touchesBothAntimeridians && lat <= -84.36 && Math.abs(lng) >= 179.99) continue;
      if (touchesBothAntimeridians && lat <= -89.99) continue;
      if (
        i === 0 ||
        i === raw.length - 1 ||
        Math.abs(lng - prevLng) >= minStepDeg ||
        Math.abs(lat - prevLat) >= minStepDeg
      ) {
        const u = toUnit(lat, lng);
        if (
          !prevUnit ||
          Math.abs(u[0] - prevUnit[0]) > 1e-5 ||
          Math.abs(u[1] - prevUnit[1]) > 1e-5 ||
          Math.abs(u[2] - prevUnit[2]) > 1e-5
        ) {
          sampled.push(u);
          prevUnit = u;
        }
        prevLng = lng;
        prevLat = lat;
      }
    }
    if (sampled.length < 3) return;
    // Drop closing duplicate if it matches the first vertex
    const first = sampled[0];
    const last = sampled[sampled.length - 1];
    if (
      Math.abs(first[0] - last[0]) < 1e-5 &&
      Math.abs(first[1] - last[1]) < 1e-5 &&
      Math.abs(first[2] - last[2]) < 1e-5
    ) {
      sampled.pop();
    }
    if (sampled.length < 3) return;

    const pts = new Float32Array(sampled.length * 3);
    let sx = 0;
    let sy = 0;
    let sz = 0;
    for (let i = 0; i < sampled.length; i++) {
      const [x, y, z] = sampled[i];
      pts[i * 3] = x;
      pts[i * 3 + 1] = y;
      pts[i * 3 + 2] = z;
      sx += x;
      sy += y;
      sz += z;
    }

    const clen = Math.hypot(sx, sy, sz) || 1;
    const cx = sx / clen;
    const cy = sy / clen;
    const cz = sz / clen;

    let minDot = 1;
    let maxSpan = 0;
    for (let i = 0; i < sampled.length; i++) {
      const dot = pts[i * 3] * cx + pts[i * 3 + 1] * cy + pts[i * 3 + 2] * cz;
      if (dot < minDot) minDot = dot;
      if (i > 0) {
        const d = Math.hypot(pts[i * 3] - pts[0], pts[i * 3 + 1] - pts[1], pts[i * 3 + 2] - pts[2]);
        if (d > maxSpan) maxSpan = d;
      }
    }

    // Skip sub-pixel tiny islets that only add draw calls and flicker
    if (maxSpan < 0.012) return;

    // Conservative angular margin for O(1) hemisphere culling
    const rad = Math.acos(Math.max(-1, Math.min(1, minDot)));
    out.push({ pts, cx, cy, cz, minCos: -Math.sin(Math.min(Math.PI / 2, rad + 0.06)) });
  };

  for (const f of collection.features ?? []) {
    const geom = f.geometry;
    if (!geom || !geom.coordinates) continue;
    if (geom.type === "Polygon") {
      const poly = geom.coordinates as GeoRing[];
      if (poly[0]) pushRing(poly[0]);
    } else if (geom.type === "MultiPolygon") {
      const multi = geom.coordinates as GeoRing[][];
      for (const poly of multi) {
        if (poly[0]) pushRing(poly[0]);
      }
    }
  }
  return out;
};

const drawRoundedRect = (
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) => {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
};

export default function GlobeLocation({
  locations,
  heading = "Based in South Florida. Working Nationwide.",
  subheading = "Home base in South Florida, actively expanding into key U.S. service-business target markets. Target markets listed below are growth focus regions, not established offices or past clients.",
  ariaLabel = "South Florida home base and U.S. target markets",
  className = "",
}: GlobeLocationProps) {
  const uid = useId();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState<number | null>(null);

  const activeRef = useRef(active);
  const hoveredRef = useRef<number | null>(hovered);
  const ringsRef = useRef<CompiledRing[] | null>(null);
  const wakeRef = useRef<() => void>(() => {});
  const locationsRef = useRef(locations);

  locationsRef.current = locations;

  const initialLat = Math.max(MIN_LAT, Math.min(MAX_LAT, (locations[0]?.lat ?? 26.1) * 0.72 + 12));
  const initialLng = locations[0]?.lng ?? -88;

  const rotRef = useRef({
    lat: initialLat,
    lng: initialLng,
    targetLat: initialLat,
    targetLng: initialLng,
    dragging: false,
    pointerId: -1,
    lx: 0,
    ly: 0,
    dragMoved: 0,
  });

  useEffect(() => {
    activeRef.current = active;
    const loc = locations[active];
    if (loc) {
      // Gentle framing bias keeps the contiguous U.S. balanced on the sphere
      rotRef.current.targetLat = Math.max(MIN_LAT, Math.min(MAX_LAT, loc.lat * 0.72 + 12));
      rotRef.current.targetLng = loc.lng;
    }
    wakeRef.current();
  }, [active, locations]);

  useEffect(() => {
    hoveredRef.current = hovered;
    wakeRef.current();
  }, [hovered]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const stage = stageRef.current;
    if (!canvas || !stage) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = stage.clientWidth || 420;
    let h = stage.clientHeight || 340;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    let raf = 0;
    let pulseTimer = 0;
    let inView = false;
    let geoRequested = false;
    let disposed = false;

    let oceanGrad: CanvasGradient | null = null;
    let haloGrad: CanvasGradient | null = null;

    // Precompile marker unit-sphere vectors once
    const markerUnits = locationsRef.current.map((loc) => toUnit(loc.lat, loc.lng));

    const rebuildGradients = () => {
      const cx = w / 2;
      const cy = h / 2;
      const R = Math.min(w, h) * 0.42;

      haloGrad = ctx.createRadialGradient(cx, cy, R * 0.76, cx, cy, R * 1.24);
      haloGrad.addColorStop(0, "rgba(100, 207, 255, 0.14)");
      haloGrad.addColorStop(0.55, "rgba(139, 123, 255, 0.06)");
      haloGrad.addColorStop(1, "rgba(16, 18, 21, 0)");

      oceanGrad = ctx.createRadialGradient(cx - R * 0.28, cy - R * 0.3, R * 0.08, cx, cy, R);
      oceanGrad.addColorStop(0, "#1c222a");
      oceanGrad.addColorStop(0.65, "#11151a");
      oceanGrad.addColorStop(1, "#0b0d10");
    };

    const resize = () => {
      const nw = stage.clientWidth || 420;
      const nh = stage.clientHeight || 340;
      const ndpr = Math.min(window.devicePixelRatio || 1, 1.75);
      if (nw === w && nh === h && ndpr === dpr && canvas.width > 0) return;
      w = nw;
      h = nh;
      dpr = ndpr;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      rebuildGradients();
    };
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    rebuildGradients();

    const loadGeo = () => {
      if (geoRequested || ringsRef.current) return;
      geoRequested = true;
      import("./geo/land.json")
        .then((mod) => {
          if (disposed) return;
          const collection = (mod.default ?? mod) as GeoCollection;
          ringsRef.current = compileRings(collection);
          wake();
        })
        .catch(() => {
          // Graceful fallback: graticule + pins still render cleanly
        });
    };

    const projectUnit = (
      ux: number,
      uy: number,
      uz: number,
      sinPhi0: number,
      cosPhi0: number,
      sinLam0: number,
      cosLam0: number,
      R: number,
      cx: number,
      cy: number,
    ) => {
      // Rotate around Y by -lam0
      const rx = ux * cosLam0 - uz * sinLam0;
      const rz = ux * sinLam0 + uz * cosLam0;
      // Rotate around X by +phi0
      const ry = uy * cosPhi0 - rz * sinPhi0;
      const depth = uy * sinPhi0 + rz * cosPhi0;
      return { x: cx + R * rx, y: cy - R * ry, depth, rx, ry };
    };

    const schedulePulse = () => {
      if (pulseTimer || reduced || !inView || document.hidden) return;
      pulseTimer = window.setTimeout(() => {
        pulseTimer = 0;
        if (inView && !document.hidden && !disposed) {
          wake();
        }
      }, 85); // ~12fps idle pulse ring keeps CPU/GPU cool
    };

    const draw = (now: number) => {
      raf = 0;
      if (disposed || document.hidden) return;

      const r = rotRef.current;
      let moving = false;

      if (!r.dragging) {
        const dLat = r.targetLat - r.lat;
        const dLng = wrapLngDelta(r.lng, r.targetLng);
        if (reduced) {
          r.lat = r.targetLat;
          r.lng = r.targetLng;
        } else if (Math.abs(dLat) > 0.04 || Math.abs(dLng) > 0.04) {
          r.lat += dLat * 0.1;
          r.lng = ((r.lng + dLng * 0.1 + 540) % 360) - 180;
          moving = true;
        } else {
          r.lat = r.targetLat;
          r.lng = r.targetLng;
        }
      } else {
        moving = true;
      }

      const cx = w / 2;
      const cy = h / 2;
      const R = Math.min(w, h) * 0.42;
      const phi0 = r.lat * DEG;
      const lam0 = r.lng * DEG;
      const sinPhi0 = Math.sin(phi0);
      const cosPhi0 = Math.cos(phi0);
      const sinLam0 = Math.sin(lam0);
      const cosLam0 = Math.cos(lam0);

      ctx.clearRect(0, 0, w, h);

      // Ambient atmosphere glow
      if (haloGrad) {
        ctx.fillStyle = haloGrad;
        ctx.beginPath();
        ctx.arc(cx, cy, R * 1.24, 0, TAU);
        ctx.fill();
      }

      // Ocean fill
      if (oceanGrad) {
        ctx.fillStyle = oceanGrad;
        ctx.beginPath();
        ctx.arc(cx, cy, R, 0, TAU);
        ctx.fill();
      }

      // Clipped interior (graticule, seamless land polygons, arcs)
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, TAU);
      ctx.clip();

      // Subtle latitude / longitude graticule
      ctx.strokeStyle = "rgba(244, 242, 238, 0.065)";
      ctx.lineWidth = 0.75;
      for (let lat = -60; lat <= 60; lat += 30) {
        const phi = lat * DEG;
        const cPhi = Math.cos(phi);
        const sPhi = Math.sin(phi);
        ctx.beginPath();
        let drawing = false;
        for (let lng = -180; lng <= 180; lng += 6) {
          const lam = lng * DEG;
          const p = projectUnit(cPhi * Math.sin(lam), sPhi, cPhi * Math.cos(lam), sinPhi0, cosPhi0, sinLam0, cosLam0, R, cx, cy);
          if (p.depth < 0) {
            drawing = false;
            continue;
          }
          if (!drawing) {
            ctx.moveTo(p.x, p.y);
            drawing = true;
          } else {
            ctx.lineTo(p.x, p.y);
          }
        }
        ctx.stroke();
      }
      for (let lng = -180; lng < 180; lng += 30) {
        const lam = lng * DEG;
        const sLam = Math.sin(lam);
        const cLam = Math.cos(lam);
        ctx.beginPath();
        let drawing = false;
        for (let lat = -84; lat <= 84; lat += 6) {
          const phi = lat * DEG;
          const cPhi = Math.cos(phi);
          const p = projectUnit(cPhi * sLam, Math.sin(phi), cPhi * cLam, sinPhi0, cosPhi0, sinLam0, cosLam0, R, cx, cy);
          if (p.depth < 0) {
            drawing = false;
            continue;
          }
          if (!drawing) {
            ctx.moveTo(p.x, p.y);
            drawing = true;
          } else {
            ctx.lineTo(p.x, p.y);
          }
        }
        ctx.stroke();
      }

      // Land polygons with exact horizon clipping & CW horizon-arc rejoin per ring
      const rings = ringsRef.current;
      if (rings) {
        const landFill = "rgba(100, 207, 255, 0.14)";
        const landStroke = "rgba(170, 177, 186, 0.34)";
        ctx.fillStyle = landFill;
        ctx.strokeStyle = landStroke;
        ctx.lineWidth = 0.65;

        type HorizonSeg = {
          pts: number[];
          inAngle: number;
          outAngle: number;
          used: boolean;
        };

        // Scratch arrays reused across rings to avoid per-ring allocation
        const vx: number[] = [];
        const vy: number[] = [];
        const vz: number[] = [];

        // Collect all visible coastline segments to stroke separately without rim chords
        const coastSegs: number[][] = [];

        for (let ri = 0; ri < rings.length; ri++) {
          const ring = rings[ri];
          // Quick bounding-cap check skips entire rings behind the horizon
          const czRot = ring.cx * sinLam0 + ring.cz * cosLam0;
          const cDepth = ring.cy * sinPhi0 + czRot * cosPhi0;
          if (cDepth < ring.minCos) continue;

          const pts = ring.pts;
          const len = pts.length / 3;
          vx.length = len;
          vy.length = len;
          vz.length = len;

          let anyFront = false;
          let anyBack = false;
          for (let i = 0; i < len; i++) {
            const o = i * 3;
            const ux = pts[o];
            const uy = pts[o + 1];
            const uz = pts[o + 2];
            const rx = ux * cosLam0 - uz * sinLam0;
            const rz = ux * sinLam0 + uz * cosLam0;
            const ry = uy * cosPhi0 - rz * sinPhi0;
            const depth = uy * sinPhi0 + rz * cosPhi0;
            vx[i] = rx;
            vy[i] = ry;
            vz[i] = depth;
            if (depth >= 0) anyFront = true;
            else anyBack = true;
          }

          if (!anyFront) continue;

          // Fast path: entire ring lies on the visible hemisphere
          if (!anyBack) {
            ctx.beginPath();
            for (let i = 0; i < len; i++) {
              const px = cx + R * vx[i];
              const py = cy - R * vy[i];
              if (i === 0) ctx.moveTo(px, py);
              else ctx.lineTo(px, py);
            }
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
            continue;
          }

          // Horizon-crossing ring: start from a back-facing vertex so every open chain
          // begins at an exact entry intersection and ends at an exact exit intersection.
          let startIdx = 0;
          for (let i = 0; i < len; i++) {
            if (vz[i] < 0) {
              startIdx = i;
              break;
            }
          }

          const segments: HorizonSeg[] = [];
          let curPts: number[] | null = null;
          let curIn = 0;

          const intersectHorizon = (i0: number, i1: number) => {
            const z0 = vz[i0];
            const z1 = vz[i1];
            const t = z0 / (z0 - z1);
            const ix = vx[i0] + (vx[i1] - vx[i0]) * t;
            const iy = vy[i0] + (vy[i1] - vy[i0]) * t;
            const norm = Math.hypot(ix, iy) || 1;
            const nx = ix / norm;
            const ny = iy / norm;
            return {
              x: cx + R * nx,
              y: cy - R * ny,
              angle: Math.atan2(-ny, nx),
            };
          };

          for (let step = 0; step < len; step++) {
            const i0 = (startIdx + step) % len;
            const i1 = (i0 + 1) % len;
            const f0 = vz[i0] >= 0;
            const f1 = vz[i1] >= 0;

            if (!f0 && f1) {
              const entry = intersectHorizon(i0, i1);
              curPts = [entry.x, entry.y, cx + R * vx[i1], cy - R * vy[i1]];
              curIn = entry.angle;
            } else if (f0 && f1 && curPts) {
              curPts.push(cx + R * vx[i1], cy - R * vy[i1]);
            } else if (f0 && !f1 && curPts) {
              const exit = intersectHorizon(i0, i1);
              curPts.push(exit.x, exit.y);
              segments.push({ pts: curPts, inAngle: curIn, outAngle: exit.angle, used: false });
              coastSegs.push(curPts);
              curPts = null;
            }
          }

          if (segments.length === 0) continue;

          // Rejoin open visible chains along exact circular horizon arcs in visual CW order
          // (all land.json outer rings wind CW on the sphere, so land lies to the right).
          ctx.beginPath();
          for (let si = 0; si < segments.length; si++) {
            if (segments[si].used) continue;
            let curIdx = si;
            let guard = 0;
            let started = false;

            while (guard++ <= segments.length) {
              const seg = segments[curIdx];
              seg.used = true;
              const p = seg.pts;
              if (!started) {
                ctx.moveTo(p[0], p[1]);
                started = true;
              } else {
                ctx.lineTo(p[0], p[1]);
              }
              for (let k = 2; k < p.length; k += 2) {
                ctx.lineTo(p[k], p[k + 1]);
              }

              // Pick the entry with smallest forward CW angular distance from seg.outAngle
              let nextIdx = si;
              let bestDist = Infinity;
              for (let j = 0; j < segments.length; j++) {
                let d = (segments[j].inAngle - seg.outAngle) % TAU;
                if (d < 0) d += TAU;
                if (d < bestDist) {
                  bestDist = d;
                  nextIdx = j;
                }
              }

              const targetAngle = segments[nextIdx].inAngle;
              if (bestDist > 1e-4) {
                ctx.arc(cx, cy, R, seg.outAngle, targetAngle, false);
              }

              if (nextIdx === si) {
                ctx.closePath();
                break;
              }
              if (segments[nextIdx].used) {
                ctx.closePath();
                break;
              }
              curIdx = nextIdx;
            }
          }
          ctx.fill();
        }

        // Stroke only the visible interior coastline arcs (never the clipped horizon rim)
        if (coastSegs.length > 0) {
          ctx.beginPath();
          for (let s = 0; s < coastSegs.length; s++) {
            const p = coastSegs[s];
            if (p.length < 4) continue;
            ctx.moveTo(p[0], p[1]);
            for (let k = 2; k < p.length; k += 2) {
              ctx.lineTo(p[k], p[k + 1]);
            }
          }
          ctx.stroke();
        }
      }

      // Great-circle style connecting arcs from South Florida home base to target markets
      const locs = locationsRef.current;
      const selIdx = activeRef.current;
      const hovIdx = hoveredRef.current;
      const homeIdx = locs.findIndex((l) => l.kind === "home");
      if (homeIdx >= 0 && markerUnits[homeIdx]) {
        const [hx, hy, hz] = markerUnits[homeIdx];
        const hp = projectUnit(hx, hy, hz, sinPhi0, cosPhi0, sinLam0, cosLam0, R, cx, cy);
        if (hp.depth > -0.05) {
          for (let i = 0; i < locs.length; i++) {
            if (i === homeIdx || !markerUnits[i]) continue;
            const [tx, ty, tz] = markerUnits[i];
            const tp = projectUnit(tx, ty, tz, sinPhi0, cosPhi0, sinLam0, cosLam0, R, cx, cy);
            if (tp.depth <= 0) continue;
            const isSel = i === selIdx || i === hovIdx;
            const mx = (hp.x + tp.x) / 2;
            const my = (hp.y + tp.y) / 2 - Math.hypot(tp.x - hp.x, tp.y - hp.y) * 0.2;
            ctx.beginPath();
            ctx.moveTo(hp.x, hp.y);
            ctx.quadraticCurveTo(mx, my, tp.x, tp.y);
            ctx.strokeStyle = isSel ? "rgba(100, 207, 255, 0.72)" : "rgba(139, 123, 255, 0.22)";
            ctx.lineWidth = isSel ? 1.4 : 0.85;
            ctx.stroke();
          }
        }
      }

      ctx.restore();

      // Crisp sphere rim border
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, TAU);
      ctx.strokeStyle = "rgba(100, 207, 255, 0.24)";
      ctx.lineWidth = 1;
      ctx.stroke();

      // Depth-sorted pins with smooth horizon fade (prevents popping/z-fighting)
      const projected = locs
        .map((loc, idx) => {
          const [ux, uy, uz] = markerUnits[idx] ?? toUnit(loc.lat, loc.lng);
          const p = projectUnit(ux, uy, uz, sinPhi0, cosPhi0, sinLam0, cosLam0, R, cx, cy);
          return { loc, idx, ...p };
        })
        .filter((p) => p.depth > 0.01)
        .sort((a, b) => {
          // Draw home & active/hovered markers on top regardless of tiny depth ties
          const aPri = a.idx === selIdx || a.idx === hovIdx ? 2 : a.loc.kind === "home" ? 1 : 0;
          const bPri = b.idx === selIdx || b.idx === hovIdx ? 2 : b.loc.kind === "home" ? 1 : 0;
          if (aPri !== bPri) return aPri - bPri;
          return a.depth - b.depth;
        });

      const pulse = reduced ? 0.5 : (Math.sin(now * 0.003) + 1) / 2;

      const labelBoxes: { x: number; y: number; w: number; h: number }[] = [];
      const labelsToDraw: { text: string; x: number; y: number; w: number; h: number; isHome: boolean }[] = [];

      ctx.font = '500 10px "Geist Mono", ui-monospace, monospace';

      for (const p of projected) {
        const isHome = p.loc.kind === "home";
        const isSel = p.idx === selIdx || p.idx === hovIdx;
        const alpha = Math.min(1, p.depth / 0.16);

        ctx.save();
        ctx.globalAlpha = alpha;

        if (isHome) {
          ctx.beginPath();
          ctx.arc(p.x, p.y, 7 + pulse * 8.5, 0, TAU);
          ctx.strokeStyle = `rgba(100, 207, 255, ${(0.55 - pulse * 0.4).toFixed(2)})`;
          ctx.lineWidth = 1.4;
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(p.x, p.y, isSel ? 6 : 5, 0, TAU);
          ctx.fillStyle = "#64CFFF";
          ctx.fill();
          ctx.strokeStyle = "#101215";
          ctx.lineWidth = 1.5;
          ctx.stroke();
        } else {
          if (isSel) {
            ctx.beginPath();
            ctx.arc(p.x, p.y, 9, 0, TAU);
            ctx.strokeStyle = "rgba(244, 242, 238, 0.42)";
            ctx.lineWidth = 1;
            ctx.stroke();
          }
          ctx.beginPath();
          ctx.arc(p.x, p.y, isSel ? 4.8 : 3.3, 0, TAU);
          ctx.fillStyle = isSel ? "#F4F2EE" : "rgba(196, 186, 255, 0.85)";
          ctx.fill();
          ctx.strokeStyle = "#101215";
          ctx.lineWidth = 1;
          ctx.stroke();
        }

        ctx.restore();

        if (isSel || isHome) {
          const text = p.loc.name.toUpperCase();
          const tw = ctx.measureText(text).width;
          const bw = tw + 12;
          const bh = 18;
          const pad = 8;

          // Smart placement: flip left/below near right/top edge & clamp inside canvas
          let lx = p.x + 10;
          let ly = p.y - bh - 4;
          if (lx + bw > w - pad) lx = p.x - bw - 10;
          if (ly < pad) ly = p.y + 10;
          lx = Math.max(pad, Math.min(w - pad - bw, lx));
          ly = Math.max(pad, Math.min(h - pad - bh, ly));

          // Avoid overlapping previously placed label box
          for (const prev of labelBoxes) {
            const overlapsX = lx < prev.x + prev.w + 4 && lx + bw + 4 > prev.x;
            const overlapsY = ly < prev.y + prev.h + 4 && ly + bh + 4 > prev.y;
            if (overlapsX && overlapsY) {
              const belowY = p.y + 12;
              const aboveY = prev.y - bh - 6;
              if (belowY + bh <= h - pad) ly = belowY;
              else if (aboveY >= pad) ly = aboveY;
              else ly = Math.min(h - pad - bh, prev.y + prev.h + 6);
            }
          }

          const box = { x: lx, y: ly, w: bw, h: bh };
          labelBoxes.push(box);
          labelsToDraw.push({ text, ...box, isHome });
        }
      }

      // Draw crisp pill labels above all markers
      ctx.font = '500 10px "Geist Mono", ui-monospace, monospace';
      ctx.textBaseline = "middle";
      for (const lbl of labelsToDraw) {
        drawRoundedRect(ctx, lbl.x, lbl.y, lbl.w, lbl.h, 3);
        ctx.fillStyle = "rgba(16, 18, 21, 0.92)";
        ctx.fill();
        ctx.strokeStyle = lbl.isHome ? "rgba(100, 207, 255, 0.65)" : "rgba(244, 242, 238, 0.35)";
        ctx.lineWidth = 0.85;
        ctx.stroke();
        ctx.fillStyle = lbl.isHome ? "#64CFFF" : "#F4F2EE";
        ctx.fillText(lbl.text, lbl.x + 6, lbl.y + lbl.h / 2 + 0.5);
      }

      if (moving && inView && !document.hidden) {
        raf = requestAnimationFrame(draw);
      } else if (inView && !document.hidden && !reduced) {
        schedulePulse();
      }
    };

    const wake = () => {
      if (pulseTimer) {
        window.clearTimeout(pulseTimer);
        pulseTimer = 0;
      }
      if (!raf && inView && !document.hidden && !disposed) {
        raf = requestAnimationFrame(draw);
      }
    };
    wakeRef.current = wake;

    const pickPin = (clientX: number, clientY: number, isTouch: boolean) => {
      const rect = canvas.getBoundingClientRect();
      const px = clientX - rect.left;
      const py = clientY - rect.top;
      const r = rotRef.current;
      const R = Math.min(w, h) * 0.42;
      const phi0 = r.lat * DEG;
      const lam0 = r.lng * DEG;
      const sinPhi0 = Math.sin(phi0);
      const cosPhi0 = Math.cos(phi0);
      const sinLam0 = Math.sin(lam0);
      const cosLam0 = Math.cos(lam0);

      let hit = -1;
      let best = isTouch ? 28 : 20;
      const locs = locationsRef.current;
      for (let i = 0; i < locs.length; i++) {
        const [ux, uy, uz] = markerUnits[i] ?? toUnit(locs[i].lat, locs[i].lng);
        const p = projectUnit(ux, uy, uz, sinPhi0, cosPhi0, sinLam0, cosLam0, R, w / 2, h / 2);
        if (p.depth <= 0.01) continue;
        const d = Math.hypot(p.x - px, p.y - py);
        if (d < best) {
          best = d;
          hit = i;
        }
      }
      return hit;
    };

    const onDown = (e: PointerEvent) => {
      const hit = pickPin(e.clientX, e.clientY, e.pointerType === "touch");
      if (hit >= 0) {
        setActive(hit);
        return;
      }
      rotRef.current.dragging = true;
      rotRef.current.pointerId = e.pointerId;
      rotRef.current.lx = e.clientX;
      rotRef.current.ly = e.clientY;
      rotRef.current.dragMoved = 0;
      canvas.setPointerCapture(e.pointerId);
      wake();
    };

    const onMove = (e: PointerEvent) => {
      if (rotRef.current.dragging && rotRef.current.pointerId === e.pointerId) {
        const dx = e.clientX - rotRef.current.lx;
        const dy = e.clientY - rotRef.current.ly;
        rotRef.current.lx = e.clientX;
        rotRef.current.ly = e.clientY;
        rotRef.current.dragMoved += Math.abs(dx) + Math.abs(dy);
        rotRef.current.lng = ((rotRef.current.lng - dx * 0.35 + 540) % 360) - 180;
        rotRef.current.lat = Math.max(MIN_LAT, Math.min(MAX_LAT, rotRef.current.lat + dy * 0.32));
        rotRef.current.targetLng = rotRef.current.lng;
        rotRef.current.targetLat = rotRef.current.lat;
        wake();
        return;
      }
      if (e.pointerType !== "touch") {
        const hit = pickPin(e.clientX, e.clientY, false);
        const nextHover = hit >= 0 ? hit : null;
        if (nextHover !== hoveredRef.current) {
          setHovered(nextHover);
        }
        canvas.style.cursor = hit >= 0 ? "pointer" : "grab";
      }
    };

    const onUp = (e: PointerEvent) => {
      if (rotRef.current.pointerId === e.pointerId) {
        rotRef.current.dragging = false;
        rotRef.current.pointerId = -1;
      }
    };

    const onLeave = () => {
      if (!rotRef.current.dragging) {
        if (hoveredRef.current !== null) {
          setHovered(null);
        }
        canvas.style.cursor = "grab";
      }
    };

    const onDblClick = () => {
      setActive(0);
    };

    const onVisibility = () => {
      if (document.hidden) {
        if (raf) {
          cancelAnimationFrame(raf);
          raf = 0;
        }
        if (pulseTimer) {
          window.clearTimeout(pulseTimer);
          pulseTimer = 0;
        }
      } else {
        wake();
      }
    };

    const ro = new ResizeObserver(() => {
      resize();
      wake();
    });
    ro.observe(stage);

    // Preload GeoJSON when globe is close to entering viewport
    const preloadIo = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          loadGeo();
          preloadIo.disconnect();
        }
      },
      { rootMargin: "320px 0px" },
    );
    preloadIo.observe(stage);

    const io = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        if (inView) {
          loadGeo();
          wake();
        } else {
          if (raf) {
            cancelAnimationFrame(raf);
            raf = 0;
          }
          if (pulseTimer) {
            window.clearTimeout(pulseTimer);
            pulseTimer = 0;
          }
        }
      },
      { threshold: 0.05 },
    );
    io.observe(stage);

    canvas.addEventListener("pointerdown", onDown);
    canvas.addEventListener("pointermove", onMove, { passive: true });
    canvas.addEventListener("pointerup", onUp);
    canvas.addEventListener("pointercancel", onUp);
    canvas.addEventListener("pointerleave", onLeave);
    canvas.addEventListener("dblclick", onDblClick);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      disposed = true;
      wakeRef.current = () => {};
      if (raf) cancelAnimationFrame(raf);
      if (pulseTimer) window.clearTimeout(pulseTimer);
      ro.disconnect();
      io.disconnect();
      preloadIo.disconnect();
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerup", onUp);
      canvas.removeEventListener("pointercancel", onUp);
      canvas.removeEventListener("pointerleave", onLeave);
      canvas.removeEventListener("dblclick", onDblClick);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  const current = locations[active] ?? locations[0];
  if (!current) return null;

  const homeLoc = locations.find((l) => l.kind === "home");
  const targetLocs = locations.filter((l) => l.kind === "target");

  return (
    <div
      aria-label={ariaLabel}
      className={`grid grid-cols-1 overflow-hidden border border-border bg-[color-mix(in_srgb,var(--background)_94%,transparent)] lg:grid-cols-12 ${className}`}
    >
      {/* Left: Reach Summary & Accessible Marker Controls */}
      <div className="flex flex-col justify-between gap-6 p-5 sm:p-6 lg:col-span-6 lg:p-8">
        <div className="space-y-3">
          <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-accent">
            National Reach
          </p>
          <h3 className="font-heading text-[length:var(--text-h3)] font-light text-foreground leading-[1.15]">
            {heading}
          </h3>
          <p className="max-w-[56ch] text-[length:var(--text-small)] leading-[1.6] text-muted-foreground">
            {subheading}
          </p>
        </div>

        {/* Active Marker Readout */}
        <div id={`${uid}-readout`} aria-live="polite" className="border border-border bg-card p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-heading text-[length:var(--text-body-lg)] font-light text-foreground">
              {current.name}
            </span>
            <span
              className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.06em] ${
                current.kind === "home"
                  ? "border-accent/50 bg-accent/15 text-accent"
                  : "border-border bg-foreground/[0.04] text-muted-foreground"
              }`}
            >
              {current.kind === "home" ? "Home Base" : "Target Market"}
            </span>
          </div>
          <p className="mt-2 font-sans text-[length:var(--text-small)] leading-[1.55] text-muted-foreground">
            {current.note}
          </p>
        </div>

        {/* Distinct Legend & Interactive Market Chips */}
        <div className="space-y-3 border-t border-border/70 pt-4">
          {homeLoc && (
            <div className="flex flex-wrap items-center gap-2">
              <span className="mr-1 font-mono text-[10px] uppercase tracking-[0.06em] text-muted-foreground">
                Home Base:
              </span>
              <button
                type="button"
                aria-pressed={locations[active]?.id === homeLoc.id}
                onMouseEnter={() => setActive(locations.findIndex((l) => l.id === homeLoc.id))}
                onClick={() => setActive(locations.findIndex((l) => l.id === homeLoc.id))}
                className={`inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] uppercase tracking-[0.04em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                  locations[active]?.id === homeLoc.id
                    ? "border-accent bg-accent/15 text-accent"
                    : "border-accent/40 text-foreground hover:bg-accent/10"
                }`}
              >
                <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
                {homeLoc.name}
              </button>
            </div>
          )}

          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1 font-mono text-[10px] uppercase tracking-[0.06em] text-muted-foreground">
              Target Markets:
            </span>
            {targetLocs.map((loc) => {
              const idx = locations.findIndex((l) => l.id === loc.id);
              const isSelected = idx === active;
              return (
                <button
                  key={loc.id}
                  type="button"
                  aria-pressed={isSelected}
                  onMouseEnter={() => setActive(idx)}
                  onClick={() => setActive(idx)}
                  className={`inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.03em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                    isSelected
                      ? "border-foreground bg-foreground text-background"
                      : "border-border bg-transparent text-muted-foreground hover:border-foreground/50 hover:text-foreground"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`size-1.5 rounded-full ${isSelected ? "bg-background" : "bg-foreground/40"}`}
                  />
                  {loc.name}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Right: Interactive Orthographic Globe (lazy GeoJSON, zero second WebGL context) */}
      <div
        ref={stageRef}
        className="relative aspect-[4/3] min-h-[290px] w-full overflow-hidden border-t border-border bg-[radial-gradient(circle_at_50%_50%,color-mix(in_srgb,var(--accent)_10%,transparent)_0%,transparent_66%)] lg:col-span-6 lg:aspect-auto lg:min-h-[350px] lg:border-l lg:border-t-0"
      >
        <canvas
          ref={canvasRef}
          aria-label="Interactive globe showing South Florida home base and U.S. target markets"
          className="block h-full w-full touch-pan-y select-none active:cursor-grabbing"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-3 left-3 flex items-center gap-3 rounded-full border border-border/80 bg-background/90 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.05em] text-muted-foreground"
        >
          <span className="inline-flex items-center gap-1.5 text-foreground">
            <span className="size-1.5 rounded-full bg-accent" />
            Home
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="size-1.5 rounded-full bg-[#c4baff]" />
            Target Market
          </span>
        </div>
      </div>
    </div>
  );
}
