import LectureProgress from "../models/lecture_progress.model.js";

class LectureProgressService {
  // [POST] /lecture-progresses/{id}/upsert
  async upsertLectureProgress(user_id, data) {
    try {
      await LectureProgress.upsert({
        user_id,
        ...data,
        last_watched_at: new Date(),
      });
    } catch (error) {
      throw error;
    }
  }
}

export default new LectureProgressService();
