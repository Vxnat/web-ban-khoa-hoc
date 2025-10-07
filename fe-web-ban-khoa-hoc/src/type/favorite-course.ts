import { Instructor } from "./instructor";

type FavoriteCourse = {
  id: number;
  title: string;
  slug: string;
  thumbnail: string;
  original_price: number;
  discounted_price: number;
  average_rating: number;
  instructor: Instructor;
};

type FavoriteCoursesResponse = {
  data: FavoriteCourse[];
  total: number;
  totalPages: number;
};

export type { FavoriteCourse, FavoriteCoursesResponse };
