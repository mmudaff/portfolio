"use client";

import { useState, type ImgHTMLAttributes } from "react";
import { FALLBACK_PROJECT_IMAGE, withBasePath } from "@/lib/assets";

interface AssetImageProps extends Omit<ImgHTMLAttributes<HTMLImageElement>, "src"> {
  src: string;
  fallbackSrc?: string;
}

/**
 * Static-export safe image wrapper that automatically applies the configured
 * GitHub Pages basePath and falls back to a local placeholder if an asset is missing.
 */
export function AssetImage({
  src,
  fallbackSrc = FALLBACK_PROJECT_IMAGE,
  alt,
  loading = "lazy",
  decoding = "async",
  ...rest
}: AssetImageProps) {
  const [failed, setFailed] = useState(false);
  const resolvedSrc = withBasePath(failed ? fallbackSrc : src);

  return (
    // Standard img is used intentionally for static export basePath and onError fallback support
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={resolvedSrc}
      alt={alt}
      loading={loading}
      decoding={decoding}
      onError={() => {
        if (!failed && fallbackSrc) {
          setFailed(true);
        }
      }}
      {...rest}
    />
  );
}
