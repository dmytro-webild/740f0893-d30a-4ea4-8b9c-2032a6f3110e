import { useSyncExternalStore } from "react";

export type DriftStats = { count: number; frameMs: number; firstFrame: number; fps: number };

export const driftCount = () => {
  if (typeof window === "undefined") return 8000;
  const cores = navigator.hardwareConcurrency || 4;
  const isDesktop = matchMedia("(min-width: 1024px)").matches;
  const isTablet = matchMedia("(min-width: 640px)").matches;
  if (isDesktop) return cores <= 4 ? 10000 : 14000;
  if (isTablet) return 9000;
  return 6000;
};

let stats: DriftStats = { count: 0, frameMs: 0, firstFrame: 0, fps: 0 };
const listeners = new Set<() => void>();

export const publishDriftStats = (next: Partial<DriftStats>) => {
  stats = { ...stats, ...next };
  listeners.forEach((l) => l());
};

const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => {
    listeners.delete(l);
  };
};
const read = () => stats;

export const useDriftStats = () => useSyncExternalStore(subscribe, read, read);
