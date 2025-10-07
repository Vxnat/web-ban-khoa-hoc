import { StaticImageData } from "next/image";
import { Course } from "./course";

type PersonalNotification = {
  id: number;
  title: string;
  content: string;
  created_at: string;
  type: string;
  courseImg?: string | StaticImageData;
  is_read: boolean;
  is_important: boolean;
  course?: Course;
};

type PersonalNotificationResponse = {
  data: PersonalNotification[];
  nextPage: number | null;
  hasMore: boolean;
};

type PersonalNotificationPaginationResponse = {
  data: PersonalNotification[];
  total: number;
  totalPages: number;
};

type GlobalNotification = {
  id: number;
  title: string;
  content: string;
  target_role: string;
  created_at: string;
  is_read: boolean;
  is_important: boolean;
};

type GlobalNotificationResponse = {
  data: GlobalNotification[];
  nextPage: number | null;
  hasMore: boolean;
};

type GlobalNotificationPaginationResponse = {
  data: GlobalNotification[];
  total: number;
  totalPages: number;
};

export type {
  PersonalNotification,
  GlobalNotification,
  PersonalNotificationResponse,
  PersonalNotificationPaginationResponse,
  GlobalNotificationResponse,
  GlobalNotificationPaginationResponse,
};
