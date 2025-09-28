export function getInitials(text: string) {
  if (!text.trim().length) return "UN";

  const arr = text.split(" ");

  if (arr.length === 1) {
    return arr[0].slice(0, 2).toUpperCase();
  }

  return arr
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}
