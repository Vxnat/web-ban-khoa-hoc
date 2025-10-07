import { privateApi } from "../axios/axiosInstances";

export const upsertLectureProgress = async ({
  id,
  lecture_id,
  watched_duration,
  is_completed,
}: {
  id: number;
  lecture_id: number;
  watched_duration: number;
  is_completed?: boolean;
}) => {
  try {
    await privateApi.post("/lecture-progresses/upsert", {
      id,
      lecture_id,
      watched_duration,
      is_completed,
    });
  } catch (error: any) {
    throw error;
  }
};
