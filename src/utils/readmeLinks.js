const USERNAME_PATTERN = /^[A-Za-z0-9](?:[A-Za-z0-9-]{0,37}[A-Za-z0-9])?$/;

export function normalizeGitHubUsername(value) {
  const candidate = typeof value === "string" ? value.trim() : "";
  return USERNAME_PATTERN.test(candidate) ? candidate : "username";
}

export function normalizePortfolioUrl(value) {
  if (typeof value !== "string" || !value.trim()) return "";
  try {
    const url = new URL(value.trim());
    if (!["http:", "https:"].includes(url.protocol) || !url.hostname || url.username || url.password) {
      return "";
    }
    return url.toString();
  } catch {
    return "";
  }
}
