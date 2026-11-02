export function parseSearchParam<T extends "string" | "array">(
  param?: string | string[],
  returnType: T = "string" as T,
  defaultValue?: T extends "string" ? string : string[]
): T extends "string" ? string : string[] {
  if (!param) {
    return (defaultValue ??
      (returnType === "array" ? [] : "")) as T extends "string"
      ? string
      : string[];
  }

  if (returnType === "array") {
    return (
      Array.isArray(param) ? param : param.split(",").map((v) => v.trim())
    ) as T extends "string" ? string : string[];
  }

  return (
    Array.isArray(param) ? param[0] ?? defaultValue ?? "" : param
  ) as T extends "string" ? string : string[];
}
