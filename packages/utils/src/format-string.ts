type formatType = "decamelize" | "titleCase";

function formatString(input: string, formatType: formatType): string {
  switch (formatType) {
    case "decamelize":
      return input
        .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
        .replace(/([A-Z])([A-Z][a-z])/g, "$1 $2")
        .trim();

    case "titleCase":
      return input
        .toLowerCase()
        .replace(/_/g, " ")
        .replace(/\b\w/g, (char) => char.toUpperCase());

    default:
      return input;
  }
}

export { formatString };
