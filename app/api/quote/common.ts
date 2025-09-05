export function requireToken(url: URL) {
  const t = url.searchParams.get("t") || "";
  if (!t) throw new Error("MISSING_TOKEN");
  return t;
}
