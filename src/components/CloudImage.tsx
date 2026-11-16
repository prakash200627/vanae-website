import Image, { type ImageProps } from "next/image";
import {
  cloudinaryImageSrcSet,
  resolveCloudinarySrc,
} from "@/lib/cloudinaryAssets";

/**
 * `images.unoptimized` is enabled, so Next.js ignores a custom loader.
 * Mapped assets get a width srcset. The `src` remains the uncapped delivery
 * URL so a browser that ignores srcset still receives a working image.
 * Crop, aspect ratio, and object position stay on the existing class names.
 */
export default function CloudImage({
  src,
  alt,
  fill,
  priority,
  loading,
  sizes,
  width,
  height,
  className,
  ...rest
}: ImageProps) {
  const resolved = typeof src === "string" ? resolveCloudinarySrc(src, "image") : src;
  const srcSet = typeof src === "string" ? cloudinaryImageSrcSet(src) : undefined;

  if (typeof resolved !== "string" || !srcSet || resolved === src) {
    return (
      <Image
        src={src}
        alt={alt}
        fill={fill}
        priority={priority}
        loading={loading}
        sizes={sizes}
        width={width}
        height={height}
        className={className}
        {...rest}
      />
    );
  }

  return (
    // next/image is unoptimized and does not emit a width srcset.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={resolved}
      srcSet={srcSet}
      sizes={sizes}
      alt={alt}
      width={fill || typeof width !== "number" ? undefined : width}
      height={fill || typeof height !== "number" ? undefined : height}
      className={
        fill
          ? ["absolute inset-0 h-full w-full", className].filter(Boolean).join(" ")
          : className
      }
      loading={priority ? "eager" : loading ?? "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      {...rest}
    />
  );
}
