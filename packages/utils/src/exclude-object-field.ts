export function excludeObjectField<T extends object, K extends keyof T>(
  obj: T,
  key: K
): Omit<T, K> {
  const clone = { ...obj };
  delete clone[key];
  return clone;
}
