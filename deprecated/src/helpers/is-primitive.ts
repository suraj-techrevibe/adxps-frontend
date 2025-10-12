import { isObjectType } from "./is-object";
import { isNullOrUndefined } from "./is-null-or-undefined";

type Primitive = null | undefined | string | number | boolean | symbol | bigint;

export const isPrimitive = (value: unknown): value is Primitive =>
  isNullOrUndefined(value) || !isObjectType(value);
