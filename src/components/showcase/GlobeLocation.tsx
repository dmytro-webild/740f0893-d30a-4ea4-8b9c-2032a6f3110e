"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import landData from "./geo/land.json";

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

const DEG = Math.PI / 180;

const extractRings = (collection: GeoCollection): GeoRing[] => {
  const rings: GeoRing[] = [];
  for (const f of collection.features ?? []) {
    const geom = f.geometry;
    if (!geom || !geom.coordinates) continue;
    if (geom.type === "Polygon") {
      const poly = geom.coordinates as GeoRing[];
      if (poly[0]) rings.push(poly[0]);
    } else if (geom.type === "MultiPolygon") {
      const multi = geom.coordinates as GeoRing[][];
      for (const poly of multi) {
        if (poly[0]) rings.push(poly[0]);
      }
    }
  }
  return rings;
};

const project = (lat: number, lng: number, cLat: number, cLng: number, R: number, cx: number, cy: number) => {
  const phi = lat * DEG;
  const lam = lng * DEG;
  const phi0 = cLat * DEG;
  const lam0 = cLng * DEG;
  const cosC = Math.sin(phi0) * Math.sin(phi) + Math.cos(phi0) * Math.cos(phi) * Math.cos(lam - lam0);
  const x = cx + R * Math.cos(phi) * Math.sin(lam - lam0);
  const y = cy - R * (Math.cos(phi0) * Math.sin(phi) - Math.sin(phi0) * Math.cos(phi) * Math.cos(lam - lam0));
  return { x, y, visible: cosC >= 0, depth: cosC };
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

  const rotRef = useRef({
    lat: locations[0]?.lat ?? 32,
    lng: locations[0]?.lng ?? -92,
    targetLat: locations[0]?.lat ?? 32,
    targetLng: locations[0]?.lng ?? -92,
    dragging: false,
    lx: 0,
    ly: 0,
  });

  const rings = useMemo(() => extractRings(landData as GeoCollection), []);

  useEffect(() => {
    const loc = locations[active];
    if (!loc) return;
    // Slight framing bias so North America stays balanced in view
    rotRef.current.targetLat = Math.max(-20, Math.min(55, loc.lat * 0.72 + 9));
    rotRef.current.targetLng = loc.lng;
  }, [active, locations]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const stage = stageRef.current;
    if (!canvas || !stage) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = stage.clientWidth || 420;
    let h = stage.clientHeight || 340;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let raf = 0;
    let inView = false;

    const resize = () => {
      w = stage.clientWidth || 420;
      h = stage.clientHeight || 340;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const draw = (now: number) => {
      const r = rotRef.current;
      if (!r.dragging) {
        const lerp = reduced ? 1 : 0.08;
        r.lat += (r.targetLat - r.lat) * lerp;
        r.lng += (r.targetLng - r.lng) * lerp;
      }

      ctx.clearRect(0, 0, w, h);
      const cx = w / 2;
      const cy = h / 2;
      const R = Math.min(w, h) * 0.42;

      // Ambient sphere glow
      const halo = ctx.createRadialGradient(cx, cy, R * 0.75, cx, cy, R * 1.24);
      halo.addColorStop(0, "rgba(100, 207, 255, 0.14)");
      halo.addColorStop(0.55, "rgba(139, 123, 255, 0.06)");
      halo.addColorStop(1, "rgba(16, 18, 21, 0)");
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(cx, cy, R * 1.24, 0, Math.PI * 2);
      ctx.fill();

      // Sphere ocean fill
      const ocean = ctx.createRadialGradient(cx - R * 0.28, cy - R * 0.3, R * 0.1, cx, cy, R);
      ocean.addColorStop(0, "#1c222a");
      ocean.addColorStop(0.65, "#11151a");
      ocean.addColorStop(1, "#0b0d10");
      ctx.fillStyle = ocean;
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.fill();

      // Clip to globe circle
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.clip();

      // Subtle latitude / longitude graticule
      ctx.strokeStyle = "rgba(244, 242, 238, 0.06)";
      ctx.lineWidth = 0.75;
      for (let lat = -60; lat <= 60; lat += 30) {
        ctx.beginPath();
        let moved = false;
        for (let lng = -180; lng <= 180; lng += 6) {
          const p = project(lat, lng, r.lat, r.lng, R, cx, cy);
          if (!p.visible) {
            moved = false;
            continue;
          }
          if (!moved) {
            ctx.moveTo(p.x, p.y);
            moved = true;
          } else {
            ctx.lineTo(p.x, p.y);
          }
        }
        ctx.stroke();
      }
      for (let lng = -180; lng < 180; lng += 30) {
        ctx.beginPath();
        let moved = false;
        for (let lat = -84; lat <= 84; lat += 6) {
          const p = project(lat, lng, r.lat, r.lng, R, cx, cy);
          if (!p.visible) {
            moved = false;
            continue;
          }
          if (!moved) {
            ctx.moveTo(p.x, p.y);
            moved = true;
          } else {
            ctx.lineTo(p.x, p.y);
          }
        }
        ctx.stroke();
      }

      // Real land polygons from bundled GeoJSON
      ctx.fillStyle = "rgba(100, 207, 255, 0.14)";
      ctx.strokeStyle = "rgba(170, 177, 186, 0.32)";
      ctx.lineWidth = 0.65;

      for (const ring of rings) {
        ctx.beginPath();
        let drawing = false;
        for (let i = 0; i < ring.length; i += 2) {
          const [lng, lat] = ring[i];
          const p = project(lat, lng, r.lat, r.lng, R, cx, cy);
          if (!p.visible) {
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
        ctx.fill();
        ctx.stroke();
      }

      // Subtle connecting arcs from South Florida home base to target markets
      const home = locations.find((l) => l.kind === "home");
      if (home) {
        const hp = project(home.lat, home.lng, r.lat, r.lng, R, cx, cy);
        if (hp.visible) {
          locations.forEach((loc, idx) => {
            if (loc.kind === "home") return;
            const tp = project(loc.lat, loc.lng, r.lat, r.lng, R, cx, cy);
            if (!tp.visible) return;
            const isSel = idx === active || idx === hovered;
            const mx = (hp.x + tp.x) / 2;
            const my = (hp.y + tp.y) / 2 - Math.hypot(tp.x - hp.x, tp.y - hp.y) * 0.22;
            ctx.beginPath();
            ctx.moveTo(hp.x, hp.y);
            ctx.quadraticCurveTo(mx, my, tp.x, tp.y);
            ctx.strokeStyle = isSel ? "rgba(100, 207, 255, 0.68)" : "rgba(139, 123, 255, 0.22)";
            ctx.lineWidth = isSel ? 1.4 : 0.85;
            ctx.stroke();
          });
        }
      }

      ctx.restore();

      // Crisp sphere rim
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(100, 207, 255, 0.24)";
      ctx.lineWidth = 1;
      ctx.stroke();

      // Market pins & active/hover labels
      const pulse = reduced ? 0.5 : (Math.sin(now * 0.0032) + 1) / 2;
      locations.forEach((loc, i) => {
        const p = project(loc.lat, loc.lng, r.lat, r.lng, R, cx, cy);
        if (!p.visible) return;
        const isHome = loc.kind === "home";
        const isSel = i === active || i === hovered;

        if (isHome) {
          ctx.beginPath();
          ctx.arc(p.x, p.y, 7 + pulse * 9, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(100, 207, 255, ${(0.55 - pulse * 0.4).toFixed(2)})`;
          ctx.lineWidth = 1.4;
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(p.x, p.y, isSel ? 6 : 5, 0, Math.PI * 2);
          ctx.fillStyle = "#64CFFF";
          ctx.fill();
          ctx.strokeStyle = "#101215";
          ctx.lineWidth = 1.5;
          ctx.stroke();
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, isSel ? 5 : 3.2, 0, Math.PI * 2);
          ctx.fillStyle = isSel ? "#F4F2EE" : "rgba(196, 186, 255, 0.78)";
          ctx.fill();
          if (isSel) {
            ctx.beginPath();
            ctx.arc(p.x, p.y, 9, 0, Math.PI * 2);
            ctx.strokeStyle = "rgba(244, 242, 238, 0.42)";
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }

        if (isSel || isHome) {
          ctx.font = '500 10px "Geist Mono", ui-monospace, monospace';
          const text = loc.name.toUpperCase();
          const tw = ctx.measureText(text).width;
          const bx = p.x + 10;
          const by = p.y - 10;
          ctx.fillStyle = "rgba(16, 18, 21, 0.88)";
          ctx.strokeStyle = isHome ? "rgba(100, 207, 255, 0.55)" : "rgba(244, 242, 238, 0.25)";
          ctx.lineWidth = 0.75;
          ctx.fillRect(bx - 5, by - 9, tw + 10, 16);
          ctx.strokeRect(bx - 5, by - 9, tw + 10, 16);
          ctx.fillStyle = isHome ? "#64CFFF" : "#F4F2EE";
          ctx.fillText(text, bx, by + 2.5);
        }
      });

      if (inView && !document.hidden) {
        raf = requestAnimationFrame(draw);
      } else {
        raf = 0;
      }
    };

    const wake = () => {
      if (!raf && inView && !document.hidden) {
        raf = requestAnimationFrame(draw);
      }
    };

    const pickPin = (clientX: number, clientY: number) => {
      const rect = canvas.getBoundingClientRect();
      const px = clientX - rect.left;
      const py = clientY - rect.top;
      const r = rotRef.current;
      const R = Math.min(w, h) * 0.42;
      let hit = -1;
      let best = 18;
      locations.forEach((loc, i) => {
        const p = project(loc.lat, loc.lng, r.lat, r.lng, R, w / 2, h / 2);
        if (!p.visible) return;
        const d = Math.hypot(p.x - px, p.y - py);
        if (d < best) {
          best = d;
          hit = i;
        }
      });
      return hit;
    };

    const onDown = (e: PointerEvent) => {
      const hit = pickPin(e.clientX, e.clientY);
      if (hit >= 0) {
        setActive(hit);
        return;
      }
      rotRef.current.dragging = true;
      rotRef.current.lx = e.clientX;
      rotRef.current.ly = e.clientY;
      canvas.setPointerCapture(e.pointerId);
    };

    const onMove = (e: PointerEvent) => {
      if (rotRef.current.dragging) {
        const dx = e.clientX - rotRef.current.lx;
        const dy = e.clientY - rotRef.current.ly;
        rotRef.current.lx = e.clientX;
        rotRef.current.ly = e.clientY;
        rotRef.current.lng -= dx * 0.35;
        rotRef.current.lat = Math.max(-65, Math.min(65, rotRef.current.lat + dy * 0.35));
        rotRef.current.targetLng = rotRef.current.lng;
        rotRef.current.targetLat = rotRef.current.lat;
        wake();
        return;
      }
      const hit = pickPin(e.clientX, e.clientY);
      setHovered(hit >= 0 ? hit : null);
      canvas.style.cursor = hit >= 0 ? "pointer" : "grab";
    };

    const onUp = () => {
      rotRef.current.dragging = false;
    };

    const ro = new ResizeObserver(() => {
      resize();
      wake();
    });
    ro.observe(stage);

    const io = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        if (inView) wake();
      },
      { threshold: 0.1 },
    );
    io.observe(stage);

    canvas.addEventListener("pointerdown", onDown);
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerup", onUp);
    canvas.addEventListener("pointercancel", onUp);
    document.addEventListener("visibilitychange", wake);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerup", onUp);
      canvas.removeEventListener("pointercancel", onUp);
      document.removeEventListener("visibilitychange", wake);
    };
  }, [rings, locations, active, hovered]);

  const current = locations[active] ?? locations[0];
  if (!current) return null;

  const homeLoc = locations.find((l) => l.kind === "home");
  const targetLocs = locations.filter((l) => l.kind === "target");

  return (
    <div
      aria-label={ariaLabel}
      className={`grid grid-cols-1 overflow-hidden border border-border bg-[color-mix(in_srgb,var(--background)_92%,transparent)] lg:grid-cols-12 ${className}`}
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
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] uppercase tracking-[0.04em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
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
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.03em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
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

      {/* Right: Interactive Orthographic Globe (zero second WebGL context) */}
      <div
        ref={stageRef}
        className="relative min-h-[290px] w-full overflow-hidden border-t border-border bg-[radial-gradient(circle_at_50%_50%,color-mix(in_srgb,var(--accent)_10%,transparent)_0%,transparent_66%)] lg:col-span-6 lg:min-h-[350px] lg:border-l lg:border-t-0"
      >
        <canvas
          ref={canvasRef}
          aria-label="Interactive globe showing South Florida home base and U.S. target markets"
          className="block h-full w-full touch-pan-y select-none active:cursor-grabbing"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-3 left-3 flex items-center gap-3 rounded-full border border-border/80 bg-background/85 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.05em] text-muted-foreground backdrop-blur-sm"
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
