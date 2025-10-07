import { UserProfile } from "./user";

type CourseComment = {
  id: number;
  parent_id: number | null;
  course_id: number;
  content: string;
  created_at: string;
  updated_at: string;
  reply_count: number;
  user: UserProfile;
  isPending: boolean;
};

type ParentCommentResponse = {
  data: CourseComment[];
  total: number;
  totalPages: number;
};

type ChildCommentResponse = {
  data: CourseComment[];
};

type ActionType = "update" | "delete" | "create" | "reply";

interface ActionPayload {
  id?: number;
  content?: string;
  courseId?: number;
  parentId?: number | null;
}

export type {
  CourseComment,
  ParentCommentResponse,
  ChildCommentResponse,
  ActionType,
  ActionPayload,
};
