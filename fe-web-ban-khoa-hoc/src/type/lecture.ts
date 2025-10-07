import { LectureProgress } from "./lecture-progress";

type Lecture = {
  id: number;
  title: string;
  video_url: string;
  duration: number;
  preview_allowed: boolean;
  order: number;
  created_at: string;
  progress?: LectureProgress;
};

export type { Lecture };
