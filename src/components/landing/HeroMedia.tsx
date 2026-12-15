"use client";

import { useCallback, useState } from "react";
import { HERO_IMAGE, HERO_VIDEO } from "@/lib/examples";
import { ExampleImage } from "../ExampleImage";
import { HeroPlaceholder } from "../Placeholders";

/**
 * The family on the sofa watching their own cartoon on TV. A silent loop (built by
 * scripts/make-hero.sh) brings the TV picture to life; without it the still is shown.
 */
export function HeroMedia() {
  const [noVideo, setNoVideo] = useState(false);

  // The error event can fire before hydration, so also check the element's state on mount.
  const attach = useCallback((v: HTMLVideoElement | null) => {
    if (v && (v.error || v.networkState === HTMLMediaElement.NETWORK_NO_SOURCE))
      setNoVideo(true);
  }, []);

  if (noVideo) {
    return (
      <ExampleImage
        src={HERO_IMAGE}
        alt="Семья на диване смотрит мультфильм про себя"
        className="h-full w-full object-cover"
        fallback={<HeroPlaceholder title="Наша семья" />}
      />
    );
  }
  return (
    <video
      ref={attach}
      src={HERO_VIDEO}
      poster={HERO_IMAGE}
      className="h-full w-full object-cover"
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      aria-label="Семья на диване смотрит мультфильм про себя"
      onError={() => setNoVideo(true)}
    />
  );
}
