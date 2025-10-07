type Progress = {
  completed_percent: number;
  is_completed: boolean;
};

type CourseProgress = {
  id: number;
  title: string;
  slug: string;
  thumbnail: string;
  instructor: string;
  progress: Progress;
};
