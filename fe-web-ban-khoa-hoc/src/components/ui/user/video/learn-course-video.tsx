"use client";
import { useEffect, useRef } from "react";
import Plyr from "plyr";
import "plyr/dist/plyr.css";
import { upsertLectureProgress } from "@/lib/api/lectureProgressApi";
import { throttle } from "lodash";

type VideoPlayerProps = {
  url: string;
  id: number;
  lecture_id: number;
  watched_duration: number;
  is_completed: boolean;
};

export default function LearnCourseVideoPlayer({
  id,
  lecture_id,
  url,
  watched_duration,
  is_completed,
}: VideoPlayerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<Plyr | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const video = containerRef.current.querySelector("video")!;
    const player = new Plyr(video, {
      controls: [
        "play-large",
        "play",
        "progress",
        "current-time",
        "mute",
        "volume",
        "fullscreen",
        "pip",
        "settings",
        "speed",
      ],
    });

    playerRef.current = player;

    // save progress
    const saveProgress = throttle(
      async (currentTime: number) => {
        await upsertLectureProgress({
          id,
          lecture_id,
          watched_duration: currentTime,
        });
      },
      10000,
      { leading: false, trailing: true }
    );

    // seek to the last watched time
    player.on("loadedmetadata", () => {
      const safeTime = Math.min(watched_duration, player.duration);
      player.currentTime = safeTime;
    });

    player.on("seeked", () => saveProgress(player.currentTime));

    player.on("timeupdate", () => saveProgress(player.currentTime));

    player.on("ended", async () => {
      if (!is_completed)
        await upsertLectureProgress({
          id,
          lecture_id,
          watched_duration: player.duration,
          is_completed: true,
        });
    });

    return () => {
      player.destroy();
      saveProgress.cancel();
    };
  }, [id]);

  return (
    <div
      ref={containerRef}
      className="plyr plyr--video bg-linear-to-r from-[#485563] to-[#29323c] rounded-2xl"
    >
      <video playsInline controls>
        <source src={url} type="video/mp4" />
      </video>
    </div>
  );
}
