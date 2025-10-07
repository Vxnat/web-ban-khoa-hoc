"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import React, { useState } from "react";
import { ScrollArea } from "../../scroll-area";
import { TvMinimal } from "lucide-react";
import { Lecture } from "@/type/lecture";
import VideoPlayer from "../video/course-video-player";
import { formatSeconds } from "@/utils/FormData";

export default function PreviewLectureDialog({
  lectures,
  lecture,
}: {
  lectures: Lecture[];
  lecture: Lecture;
}) {
  const [currentLec, setCurrentLec] = useState(lecture);

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm">
          Học thử
        </Button>
      </DialogTrigger>

      <DialogContent
        className="w-full max-w-[95vw] sm:max-w-2xl rounded-lg px-4 py-6"
        aria-describedby={undefined}
      >
        <DialogHeader className="relative p-4 border-b">
          <DialogTitle className="text-lg font-semibold flex items-center">
            <TvMinimal className="mr-2" /> Xem trước bài học
          </DialogTitle>
          <DialogClose asChild></DialogClose>
        </DialogHeader>

        {/* Video Player */}
        <VideoPlayer url={currentLec.video_url} />

        {/* List of preview lectures */}
        <ScrollArea>
          <div className="p-4 space-y-2 max-h-60">
            {lectures.map((lec) => (
              <div
                key={lec.id}
                onClick={() => setCurrentLec(lec)}
                className={`flex justify-between items-center p-3 rounded border cursor-pointer transition hover:bg-gray-100 hover:border-green-400 ${
                  currentLec.id === lec.id
                    ? "bg-linear-to-r from-[#7F7FD5] via-[#86A8E7] to-[#91EAE4] border-green-400 text-white"
                    : "border"
                }`}
              >
                <div className="font-medium">{lec.title}</div>
                <span className="text-sm text-gray-500">
                  {formatSeconds(lec.duration)}
                </span>
              </div>
            ))}
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
