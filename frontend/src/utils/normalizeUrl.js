export function normalizeUrl(rawUrl) {
  if (!rawUrl) return "/placeholder.png";

  if (typeof rawUrl === "object" && rawUrl instanceof File) {
    return URL.createObjectURL(rawUrl);
  }

  const url = rawUrl.trim();

  // 1) Drive “view” link → direct download
  const driveMatch = url.match(/\/file\/d\/([^/]+)\/view/);
  if (driveMatch) {
    const dl = `https://drive.google.com/uc?export=download&id=${driveMatch[1]}`;
    return `/api/image-proxy?url=${encodeURIComponent(dl)}`;
  }

  // 2) Any Googleusercontent thumbnail that 403s → proxy it
  if (url.includes("lh3.googleusercontent.com")) {
    return `/api/image-proxy?url=${encodeURIComponent(url)}`;
  }

  // 3) Data URIs
  if (url.startsWith("data:image/")) return url;

  // 4) Absolute URLs
  if (/^[a-z][a-z0-9+.-]*:\/\//i.test(url)) return url;

  // 5) Protocol-less (www.) → https
  if (/^www\./i.test(url)) return `https://${url}`;

  // 6) Local upload path
  const base = (import.meta.env.VITE_API_BASE_URL || "http://localhost:5050").replace(/\/$/, "");
  return base + (url.startsWith("/") ? url : `/${url}`);
}
