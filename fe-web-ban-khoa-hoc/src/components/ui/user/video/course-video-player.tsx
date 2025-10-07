import React, { memo } from "react";
import dynamic from "next/dynamic";

const Plyr = dynamic(() => import("plyr-react"), { ssr: false });
import "plyr-react/plyr.css";

type VideoPlayerProps = { url: string };

function VideoPlayer({ url }: VideoPlayerProps) {
  const videoOptions = {
    type: "video" as const,
    sources: [{ src: url, provider: "html5" as const }],
  };

  return (
    <div className="plyr plyr--video">
      <Plyr source={videoOptions} />
    </div>
  );
}

export default memo(VideoPlayer);
