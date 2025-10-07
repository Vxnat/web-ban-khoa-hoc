type Student = {
  id: number;
  name: string;
  rating: number;
  is_completed: boolean;
  completed_percent: number;
};

type StudentResponse = {
  data: Student[];
  total: number;
  totalPages: number;
  totalStudent: number;
};
