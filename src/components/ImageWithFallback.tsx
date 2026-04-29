import { useState, ImgHTMLAttributes } from "react";
import { categoryImagePool } from "@/data/mockData";

const DEFAULT_FALLBACK = "https://picsum.photos/seed/gomart/600/600";

interface Props extends ImgHTMLAttributes<HTMLImageElement> {
  fallback?: string;
  seed?: string;
  /** Category id used to pick a relevant fallback image (e.g. "industrial", "apparel"). */
  category?: string;
  /** Keyword(s) for an Unsplash topical fallback, e.g. "cnc machine". */
  keyword?: string;
}

const fallbackForCategory = (category?: string, seed?: string): string => {
  if (category && categoryImagePool[category]) {
    const pool = categoryImagePool[category];
    // Deterministic pick based on seed string so each card is stable across renders
    let h = 0;
    const s = seed || category;
    for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
    const id = pool[h % pool.length];
    return `https://images.unsplash.com/${id}?auto=format&fit=crop&w=600&q=70`;
  }
  return DEFAULT_FALLBACK;
};

export const ImageWithFallback = ({
  src,
  fallback,
  seed,
  category,
  keyword,
  alt = "",
  ...rest
}: Props) => {
  const [stage, setStage] = useState<0 | 1 | 2>(0);

  // Stage 0: try original src
  // Stage 1: try category/keyword aware fallback
  // Stage 2: final picsum
  const computedFallback =
    fallback ||
    (keyword
      ? `https://source.unsplash.com/600x600/?${encodeURIComponent(keyword)}`
      : fallbackForCategory(category, seed || (alt as string)));

  const finalSrc =
    stage === 0
      ? (src as string) || computedFallback
      : stage === 1
      ? computedFallback
      : `https://picsum.photos/seed/${encodeURIComponent(seed || alt || "gomart")}/600/600`;

  return (
    <img
      {...rest}
      src={finalSrc}
      alt={alt}
      loading={rest.loading || "lazy"}
      decoding="async"
      onError={() => setStage((s) => (s < 2 ? ((s + 1) as 0 | 1 | 2) : 2))}
    />
  );
};

export { DEFAULT_FALLBACK as FALLBACK };
