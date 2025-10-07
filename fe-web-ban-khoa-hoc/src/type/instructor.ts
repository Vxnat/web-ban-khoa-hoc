type Instructor = {
  id: number;
  name: string;
  avatar_url: string;
  bio: string;
  intro_video_url: string;
};

type InstructorsResponse = {
  data: Instructor[];
};

type InstructorRespone = {
  data: Instructor;
};

type InstructorDashboardResponse = {
  data: [
    {
      label: string;
      value: number;
    }
  ];
};

export type {
  Instructor,
  InstructorsResponse,
  InstructorRespone,
  InstructorDashboardResponse,
};
