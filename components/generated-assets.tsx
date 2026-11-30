"use client";

import type React from "react";

/* A53: images GENERATED during the run by the image-generation capability
 * (R5) — provider, prompt, validation and moderation lineage live in the
 * AssetArtifact rows and s3_run.image_asset audits, never in this file. */

export function GeneratedImage_a53_about__hero_1(props?: { className?: string; style?: React.CSSProperties; priority?: boolean; [key: string]: unknown }) {
  const mergedClass = props?.className ? `a53-generated-asset ${props.className}` : "a53-generated-asset w-full h-full overflow-hidden";
  return (
    <div data-a53-slot="a53-about__hero-1" className={mergedClass} style={props?.style}>
      <ImportedGeneratedImage src="/generated/a53-about__hero-1.jpg" alt="Tall warm-daylight interior of exposed glulam columns and CLT decks with steel connector plates, straight-on slightly lo" />
    </div>
  );
}
export { GeneratedImage_a53_about__hero_1 as GeneratedImage_about__hero_1 };

function GeneratedAssetsDefault(props?: { className?: string; style?: React.CSSProperties; [key: string]: unknown }): React.ReactElement | null {
  return <GeneratedImage_a53_about__hero_1 {...props} />;
}
Object.assign(GeneratedAssetsDefault, {
  GeneratedImage_a53_about__hero_1,
});
export default GeneratedAssetsDefault;

function ImportedGeneratedImage({ src, alt }: { src: string; alt: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- deterministic bytes committed beside this file; no optimizer dependency
    <img src={src} alt={alt} decoding="async" className="h-full w-full object-cover" />
  );
}
