import { useState, ImgHTMLAttributes } from "react";

const FALLBACK = "https://picsum.photos/seed/gomart/600/600";

interface Props extends ImgHTMLAttributes<HTMLImageElement> {
  fallback?: string;
  seed?: string;
}

export const ImageWithFallback = ({ src, fallback, seed, alt = "", ...rest }: Props) => {
  const [err, setErr] = useState(false);
  const fb = fallback || `https://picsum.photos/seed/${encodeURIComponent(seed || alt || "gomart")}/600/600`;
  return (
    <img
      {...rest}
      src={err || !src ? fb : (src as string)}
      alt={alt}
      loading={rest.loading || "lazy"}
      onError={() => setErr(true)}
    />
  );
};

export { FALLBACK };
