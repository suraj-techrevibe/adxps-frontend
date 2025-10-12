export function isValidCoordinate(v?: string) {
  return v !== undefined && v.trim() !== "" && !isNaN(parseFloat(v));
}
