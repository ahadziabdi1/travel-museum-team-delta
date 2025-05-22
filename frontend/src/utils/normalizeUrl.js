export function normalizeUrl(rawUrl) {
  if (!rawUrl) return "/placeholder.png";

  if (typeof rawUrl === "object" && rawUrl instanceof File) {
    return URL.createObjectURL(rawUrl);
  }

  const url = rawUrl.trim();

  const driveMatch = url.match(/\/file\/d\/([^/]+)\/view/);
  if (driveMatch) {
    const dl = `https://drive.google.com/uc?export=download&id=${driveMatch[1]}`;
    return `/api/image-proxy?url=${encodeURIComponent(dl)}`;
  }

  if (url.includes("lh3.googleusercontent.com")) {
    return `/api/image-proxy?url=${encodeURIComponent(url)}`;
  }

  if (url.startsWith("data:image/")) return url;

  if (/^[a-z][a-z0-9+.-]*:\/\//i.test(url)) return url;

  if (/^www\./i.test(url)) return `https://${url}`;

  const base = (import.meta.env.VITE_API_BASE_URL || "http://localhost:5050").replace(/\/$/, "");
  return base + (url.startsWith("/") ? url : `/${url}`);
}
