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

export function excludeField<T extends object, K extends keyof T>(
  obj: T,
  key: K
): Omit<T, K> {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { [key]: _, ...rest } = obj;
  return rest;
}
