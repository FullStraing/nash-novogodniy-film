"use client";

import { useCallback, useState, type ReactNode } from "react";

interface Props {
  src: string;
  alt: string;
  className?: string;
  /** Rendered when the file is missing (e.g. before real examples are uploaded). */
  fallback: ReactNode;
}

/** <img> that swaps to a drawn fallback if the file is missing — even if it failed before hydration. */
export function ExampleImage({ src, alt, className = "", fallback }: Props) {
  const [failed, setFailed] = useState(false);

  const check = useCallback((img: HTMLImageElement | null) => {
    if (img && img.complete && img.naturalWidth === 0) setFailed(true);
  }, []);

  if (failed) return <>{fallback}</>;
  return (
    // eslint-disable-next-line @next/next/no-img-element -- optional local files, fallback handled here
    <img
      ref={check}
      src={src}
      alt={alt}
      className={className}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  );
}
