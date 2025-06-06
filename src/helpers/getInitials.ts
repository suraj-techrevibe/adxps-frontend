export function getInitials(name: string) {
  if (!name.length) return "UN";

  return name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}
