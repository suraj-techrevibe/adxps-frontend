function extractName(fullName: string) {
  const parts = fullName.trim().split(/\s+/);

  const firstName = parts[0] || "";
  const lastName = parts.length > 1 ? (parts[parts.length - 1] ?? "") : "";
  const middleName =
    parts.length > 2 ? parts.slice(1, parts.length - 1).join(" ") : "";

  return { firstName, middleName, lastName };
}

export { extractName };
