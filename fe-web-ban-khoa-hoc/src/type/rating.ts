import { UserProfile } from "./user";

type Rating = {
  id: number;
  stars: number;
  comment: string;
  created_at: string;
  user: UserProfile;
};

type StartCount = {
  star: number;
  count: number;
};
type RatingResponse = {
  data: Rating[];
  average_rating: number;
  total: number;
  totalPages: number;
  star_count: StartCount[];
};

type RatingStats = {
  rating: number;
  quantity: number;
  percentage: number;
};

type RatingStatsResponse = {
  data: RatingStats[];
};

type isUserRatedResponse = {
  data: boolean;
};

export type {
  Rating,
  RatingResponse,
  RatingStats,
  RatingStatsResponse,
  isUserRatedResponse,
};
