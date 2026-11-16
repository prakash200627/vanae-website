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

export const CLOUDINARY_IMAGE_WIDTHS = [640, 960, 1280, 1600] as const;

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

/** Width-capped renditions. `src` stays the uncapped URL for browsers without srcset. */
export function cloudinaryImageSrcSet(
  src: string,
  widths: readonly number[] = CLOUDINARY_IMAGE_WIDTHS
): string | undefined {
  if (cloudinaryDeliveryUrl(src, "image") === src) return undefined;
  return widths
    .map(
      (width) =>
        `${cloudinaryDeliveryUrl(src, "image", `f_auto,q_auto,c_limit,w_${width}`)} ${width}w`
    )
    .join(", ");
}

export function cloudinaryVideoUrl(src: string, maxWidth?: number): string {
  const transform = maxWidth
    ? `f_auto,q_auto,c_limit,w_${maxWidth}`
    : "f_auto,q_auto";
  return cloudinaryDeliveryUrl(src, "video", transform);
}
