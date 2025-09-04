export function getInitials(name: string) {
  if (!name.trim().length) return "UN";

  const arr = name.split(" ");

  if (arr.length === 1) {
    return arr[0].slice(0, 2).toUpperCase();
  }

  return arr
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export function decamelize(input: string): string {
  return input
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .replace(/([A-Z])([A-Z][a-z])/g, "$1 $2")
    .trim();
}

export function formatToTitleCase(input: string): string {
  return input
    .toLowerCase()
    .replace(/_/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

export function isImageUrl(url: string): boolean {
  return /\.(jpg|jpeg|png|gif|bmp|webp|svg)$/i.test(url);
}

export function uuid() {
  return crypto.getRandomValues(new Uint32Array(1))[0].toString();
}
