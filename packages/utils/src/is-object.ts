import { isDateObject } from "./is-date-object.js";
import { isNullOrUndefined } from "./is-null-or-undefined.js";

export const isObjectType = (value: unknown) => typeof value === "object";

export const isObject = <T extends object>(value: unknown): value is T =>
  !isNullOrUndefined(value) &&
  !Array.isArray(value) &&
  isObjectType(value) &&
  !isDateObject(value);
