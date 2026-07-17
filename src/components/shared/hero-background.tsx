import Image from "next/image";

interface HeroBackgroundProps {
  image?: string;
}

/**
 * Decorative background layer for dark "cinematic" hero sections.
 * Falls back to the CSS dot-grid + radial glow treatment when no image is set,
 * so every hero always has a top banner even before a photo is provided.
 */
export function HeroBackground({ image }: HeroBackgroundProps) {
  if (image) {
    return (
      <>
        <div className="pointer-events-none absolute inset-0">
          <Image src={image} alt="" fill priority className="object-cover" sizes="100vw" />
        </div>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-900 via-brand-900/85 to-brand-900/55" />
      </>
    );
  }

  return (
    <>
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
          backgroundSize: "28px 28px",
        }}
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: "radial-gradient(circle at 50% 35%, rgba(255,212,115,0.1) 0%, transparent 65%)" }}
      />
    </>
  );
}
