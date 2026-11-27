/**
 * Resolve a local `/assets/...` path to a Cloudinary delivery URL.
 * Mapping keys omit the `assets/` prefix and use decoded filenames.
 * Falls back to the original src when the cloud name or mapping is missing.
 */

import mapping from "@/data/cloudinaryPublicIds";

export function normalizeAssetKey(src: string): string {
  let key = src.trim();
  try {
    key = decodeURIComponent(key);
  } catch {
    /* keep the original key when it is not valid encoding */
  }
  return key.replace(/^\/+/, "").replace(/^assets\//, "");
}

export const CLOUDINARY_IMAGE_WIDTHS = [480, 640, 960, 1280, 1600] as const;

export function cloudinaryDeliveryUrl(
  src: string,
  resource: "image" | "video",
  transform = "f_auto,q_auto"
): string {
  const publicId = mapping[normalizeAssetKey(src)];
  const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
  if (!publicId || !cloudName) return src;
  const encodedId = publicId.split("/").map(encodeURIComponent).join("/");
  return `https://res.cloudinary.com/${cloudName}/${resource}/upload/${transform}/${encodedId}`;
}

export function resolveCloudinarySrc(
  src: string,
  resource: "image" | "video"
): string {
  return cloudinaryDeliveryUrl(src, resource);
}

/**
 * `c_limit` keeps the original aspect ratio. It does not crop or upscale.
 * Omit `maxWidth` only to test whether the asset is mapped.
 */
export function cloudinaryImageUrl(src: string, maxWidth?: number): string {
  const transform =
    typeof maxWidth === "number" ? `f_auto,q_auto,c_limit,w_${maxWidth}` : "f_auto,q_auto";
  return cloudinaryDeliveryUrl(src, "image", transform);
}

/** Width-capped renditions. The fallback `src` uses the largest candidate. */
export function cloudinaryImageSrcSet(
  src: string,
  widths: readonly number[] = CLOUDINARY_IMAGE_WIDTHS
): string | undefined {
  if (cloudinaryImageUrl(src) === src) return undefined;
  return widths
    .map((width) => `${cloudinaryImageUrl(src, width)} ${width}w`)
    .join(", ");
}

type CloudinaryVideoOptions = {
  maxWidth?: number;
  /** `eco` is for small screens. Desktop stays on `q_auto`. */
  quality?: "auto" | "eco";
};

/**
 * `c_limit` scales down inside the width and keeps the original aspect ratio.
 * It does not crop or upscale.
 */
export function cloudinaryVideoUrl(
  src: string,
  options?: CloudinaryVideoOptions
): string {
  const quality = options?.quality === "eco" ? "q_auto:eco" : "q_auto";
  const transform =
    typeof options?.maxWidth === "number"
      ? `f_auto,${quality},c_limit,w_${options.maxWidth}`
      : `f_auto,${quality}`;
  return cloudinaryDeliveryUrl(src, "video", transform);
}
