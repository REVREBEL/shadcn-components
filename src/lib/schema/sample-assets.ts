import type { AssetItem } from "./types";

function mark(id: string, name: string, body: string): AssetItem {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#1a1814"/>${body}</svg>`;
  return {
    id,
    name,
    url: `data:image/svg+xml,${encodeURIComponent(svg)}`,
  };
}

const copper = "#e08a4f";
const paper = "#f4f1ea";

export const SAMPLE_ASSETS: AssetItem[] = [
  mark("orbit", "Orbit", `<circle cx="32" cy="32" r="14" fill="none" stroke="${copper}" stroke-width="4"/><circle cx="32" cy="18" r="3" fill="${paper}"/>`),
  mark("northmark", "Northmark", `<path d="M32 12 50 32 32 52 14 32Z" fill="none" stroke="${paper}" stroke-width="3"/>`),
  mark("lattice", "Lattice", `<path d="M20 16h24M20 32h24M20 48h24M16 20v24M32 20v24M48 20v24" stroke="${copper}" stroke-width="3"/>`),
  mark("copperleaf", "Copperleaf", `<path d="M18 40c8-18 20-22 28-22-2 16-10 28-24 32-2-4-4-8-4-10Z" fill="${copper}"/>`),
  mark("quarry", "Quarry", `<path d="M16 22h32M18 32h28M22 42h20" stroke="${paper}" stroke-width="4" stroke-linecap="round"/>`),
  mark("helix", "Helix", `<path d="M18 18c16 0 12 28 28 28M18 46c16 0 12-28 28-28" fill="none" stroke="${copper}" stroke-width="3"/>`),
  mark("harbor", "Harbor", `<path d="M14 38a18 18 0 0 1 36 0" fill="none" stroke="${paper}" stroke-width="4"/><path d="M32 20v18" stroke="${copper}" stroke-width="4"/>`),
  mark("keel", "Keel", `<path d="M32 14 50 46H14Z" fill="${copper}"/>`),
  mark("aperture", "Aperture", `<path d="M32 14 48 24v16L32 50 16 40V24Z" fill="none" stroke="${paper}" stroke-width="3"/>`),
  mark("nimbus", "Nimbus", `<circle cx="26" cy="34" r="8" fill="${paper}"/><circle cx="38" cy="34" r="10" fill="${copper}"/><circle cx="32" cy="26" r="7" fill="${paper}"/>`),
  mark("flint", "Flint", `<path d="M22 46 42 18" stroke="${copper}" stroke-width="6" stroke-linecap="round"/>`),
  mark("vesper", "Vesper", `<circle cx="22" cy="22" r="4" fill="${paper}"/><circle cx="42" cy="22" r="4" fill="${copper}"/><circle cx="22" cy="42" r="4" fill="${copper}"/><circle cx="42" cy="42" r="4" fill="${paper}"/>`),
];

export function filterAssets(assets: AssetItem[], query: string) {
  const needle = query.trim().toLowerCase();
  if (!needle) return assets;
  return assets.filter((asset) => asset.name.toLowerCase().includes(needle));
}
