export function parseSearchParamAsArray(param?: string | string[]): string[] {
  if (!param) return [];
  return Array.isArray(param) ? param : param.split(",").map((v) => v.trim());
}

export function parseSearchParamAsString(
  param?: string | string[],
  defaultValue: string = ""
): string {
  if (Array.isArray(param)) {
    return param[0] ?? defaultValue;
  }
  return param ?? defaultValue;
}
