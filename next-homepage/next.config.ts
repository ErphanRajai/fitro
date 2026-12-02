import type { NextConfig } from "next";

const staticPreview = process.env.FITRO_STATIC_PREVIEW === "1";

const config: NextConfig = {
  turbopack: { root: __dirname },
  // Static hosting does not run the Coaches server handler.
  pageExtensions: staticPreview ? ["tsx", "ts", "jsx", "js"] : ["server.ts", "tsx", "ts", "jsx", "js"],
  ...(staticPreview ? {
    output: "export",
    distDir: "fitro-surge-export",
    trailingSlash: true,
    images: { unoptimized: true },
    env: { NEXT_PUBLIC_FITRO_SURGE_PREVIEW: "1" },
  } : {}),
};

export default config;
