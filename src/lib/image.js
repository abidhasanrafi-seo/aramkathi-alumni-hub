export function displayUrl(url) {
  if (!url) return url;
  if (/\.(heif|heic)$/i.test(url)) {
    return `https://images.weserv.nl/?url=${encodeURIComponent(url)}&w=400&h=400&fit=cover&output=jpg`;
  }
  return url;
}
