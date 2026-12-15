// Zamenjuje Vercel Image Optimization: next/image dobija putanje do fajlova
// koje unapred pravi scripts/optimize-images.mjs.
const PREFIX = "/ograde/";

export default function imageLoader({ src, width }: { src: string; width: number }) {
  // Ostale slike (logo) se služe kakve jesu
  if (!src.startsWith(PREFIX)) return `${src}?w=${width}`;

  const name = decodeURIComponent(src.slice(PREFIX.length)).replace(/\.(jpe?g|png)$/i, "");
  return `/opt/${width}/${encodeURIComponent(name)}.webp`;
}
