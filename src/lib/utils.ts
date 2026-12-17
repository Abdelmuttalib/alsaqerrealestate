export function formatArea(area: string): string {
  return area.replace(/(m|م)\s*2\b/gi, "$1²");
}
