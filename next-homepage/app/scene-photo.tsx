import type { CSSProperties } from "react";

const widths = {
  "hero-arched-gym": [900, 1200, 1600],
  strength: [420, 640, 900, 1080],
  swimming: [420, 640, 900, 1200, 1440],
  boxing: [420, 640, 900, 1080],
  yoga: [420, 640, 900, 1080],
  crossfit: [420, 640, 900, 1200, 1440],
  padel: [420, 640, 900, 1200, 1440],
  "training-steps": [420, 640, 900, 1200, 1680],
  "check-in": [420, 640, 900],
  membership: [420, 640, 900, 1200, 1440],
} as const;

export type Scene = keyof typeof widths;

export function ScenePhoto({ scene, sizes, alt = "", position, priority = false }: {
  scene: Scene;
  sizes: string;
  alt?: string;
  position?: string;
  priority?: boolean;
}) {
  const path = `/images/${scene}`;
  const srcSet = widths[scene].map((width) => `${path}-${width}.webp ${width}w`).join(", ");
  const isHero = scene === "hero-arched-gym";
  const portraitWidth = isHero ? 760 : scene === "membership" ? 840 : null;
  const style: CSSProperties | undefined = position ? { objectPosition: position } : undefined;

  const image = (
    <img
      className="scene-photo"
      src={`${path}-900.webp`}
      srcSet={srcSet}
      sizes={sizes}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "low"}
      decoding="async"
      draggable={false}
      style={style}
    />
  );

  return portraitWidth ? (
    <picture>
      <source
        media={isHero ? "(max-width: 700px)" : "(max-width: 700px) and (orientation: portrait)"}
        srcSet={`${path}-portrait-480.webp 480w, ${path}-portrait-${portraitWidth}.webp ${portraitWidth}w`}
        sizes={isHero ? "100vw" : "max(100vw, 80svh)"}
      />
      {image}
    </picture>
  ) : image;
}
