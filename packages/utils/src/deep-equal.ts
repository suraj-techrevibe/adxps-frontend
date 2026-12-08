import { isObject } from "./is-object.js";
import { isPrimitive } from "./is-primitive.js";
import { isDateObject } from "./is-date-object.js";

export function deepEqual(object1: unknown, object2: unknown): boolean {
  if (isPrimitive(object1) || isPrimitive(object2)) {
    return object1 === object2;
  }

  if (isDateObject(object1) && isDateObject(object2)) {
    return object1.getTime() === object2.getTime();
  }

  if (
    typeof object1 !== "object" ||
    object1 === null ||
    typeof object2 !== "object" ||
    object2 === null
  ) {
    return object1 === object2;
  }

  const record1 = object1 as Record<string, unknown>;
  const record2 = object2 as Record<string, unknown>;
  const keys1 = Object.keys(record1);
  const keys2 = Object.keys(record2);

  if (keys1.length !== keys2.length) {
    return false;
  }

  for (const key of keys1) {
    const val1 = record1[key];

    if (!keys2.includes(key)) {
      return false;
    }

    if (key !== "ref") {
      const val2 = record2[key];

      if (
        (isDateObject(val1) && isDateObject(val2)) ||
        (isObject(val1) && isObject(val2)) ||
        (Array.isArray(val1) && Array.isArray(val2))
          ? !deepEqual(val1, val2)
          : val1 !== val2
      ) {
        return false;
      }
    }
  }

  return true;
}
