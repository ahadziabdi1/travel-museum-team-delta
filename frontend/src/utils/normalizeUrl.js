export function normalizeUrl(url) {
  if (!url) return "/placeholder.png";

  if (url.startsWith("data:image/")) {
    return url;
  }

  if (/^(?:[a-z][a-z0-9+.-]*:)?\/\//i.test(url) || /^www\./i.test(url)) {
    return url.startsWith("www.") ? `https://${url}` : url;
  }

  const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:5050";
  return `${API_BASE}${url}`;
}
