import * as animeModule from "animejs";

// animejs v4 exports named functions directly; create a unified caller
type AnimeParams = Record<string, unknown>;
type AnimeFunction = {
  (params: AnimeParams): unknown;
  stagger: (val: number, opts?: Record<string, unknown>) => unknown;
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const mod = animeModule as any;
export const anime: AnimeFunction = mod.animate
  ? (params: AnimeParams) => mod.animate(params.targets, params)
  : mod.default ?? mod;

// stagger helper
if (!anime.stagger) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  (anime as any).stagger = mod.stagger ?? mod.default?.stagger ?? ((val: number, opts?: { start?: number }) => ((_: unknown, i: number) => (opts?.start ?? 0) + i * val));
}

export const stagger = mod.stagger ?? mod.default?.stagger ?? ((val: number, opts?: { start?: number }) => (_: unknown, i: number) => (opts?.start ?? 0) + i * val);
