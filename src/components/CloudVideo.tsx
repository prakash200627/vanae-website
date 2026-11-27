import React from "react";
import { cloudinaryVideoUrl, resolveCloudinarySrc } from "@/lib/cloudinaryAssets";

type CloudVideoProps = React.VideoHTMLAttributes<HTMLVideoElement> & {
  src: string;
  poster?: string;
};

const CloudVideo = React.forwardRef<HTMLVideoElement, CloudVideoProps>(
  ({ src, poster, ...rest }, ref) => {
    const desktopUrl = cloudinaryVideoUrl(src, { maxWidth: 1600 });
    const mobileUrl = cloudinaryVideoUrl(src, { maxWidth: 720, quality: "eco" });
    const posterUrl = poster ? resolveCloudinarySrc(poster, "image") : poster;
    const splitRenditions = desktopUrl !== src && mobileUrl !== desktopUrl;

    if (!splitRenditions) {
      return <video ref={ref} {...rest} src={desktopUrl} poster={posterUrl} />;
    }

    return (
      <video ref={ref} {...rest} poster={posterUrl}>
        <source media="(max-width: 767px)" src={mobileUrl} />
        <source src={desktopUrl} />
      </video>
    );
  }
);

CloudVideo.displayName = "CloudVideo";

export default CloudVideo;
