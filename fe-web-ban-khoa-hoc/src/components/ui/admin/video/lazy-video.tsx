"use client";

import { useInView } from "react-intersection-observer";
import { useState, useEffect } from "react";
import videoPlaceholder from "@/public/img/video.png";
import Image from "next/image";

type LazyVideoProps = {
  src: string;
  width?: number;
  height?: number;
  controls?: boolean;
  muted?: boolean;
};

export default function LazyVideo({
  src,
  width = 640,
  height = 360,
  controls = true,
  muted = true,
}: LazyVideoProps) {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.25,
  });

  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (inView) {
      setLoaded(true);
    }
  }, [inView]);

  return (
    <div ref={ref} style={{ width, height }}>
      {loaded ? (
        <video
          className="aspect-video"
          controls={controls}
          muted={muted}
          preload="auto"
        >
          <source src={src} type="video/mp4" />
          Trình duyệt không hỗ trợ video.
        </video>
      ) : (
        <Image
          src={videoPlaceholder}
          alt="Loading video..."
          width={width}
          height={height}
          style={{ objectFit: "cover" }}
        />
      )}
    </div>
  );
}
