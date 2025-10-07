import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { getParentComments } from "@/lib/api/courseCommentApi";
import {
  ActionPayload,
  ActionType,
  ParentCommentResponse,
} from "@/type/course-comment";
import usePagination from "@/hooks/pagination/usePagination";
import useCourseComment from "@/hooks/course-comment/useCourseComment";

export default function useDiscussionTab({
  courseId,
}: {
  courseId: number | undefined;
}) {
  const { page, handlePageChange } = usePagination();
  const commentPageSize = 3;
  const { data: parentComments, isLoading: isLoadingParentComments } =
    useQuery<ParentCommentResponse>({
      queryKey: ["parent-comments", page, courseId],
      queryFn: () =>
        getParentComments({
          courseId: courseId ?? 0,
          limit: commentPageSize,
          page,
        }),
      placeholderData: keepPreviousData,
      enabled: !!courseId,
    });
  const { handleCreateComment, handleDeleteComment, handleUpdateComment } =
    useCourseComment();

  const handleAction = (action: ActionType, payload: ActionPayload = {}) => {
    if (action === "create" && payload.content && payload.courseId) {
      handleCreateComment({
        content: payload.content,
        courseId: payload.courseId,
      });
      handlePageChange(1);
    } else if (action === "update" && payload.id && payload.content) {
      handleUpdateComment({
        id: payload.id,
        content: payload.content,
        parentId: payload.parentId,
      });
    } else if (
      action === "reply" &&
      payload.content &&
      payload.courseId &&
      payload.parentId
    ) {
      handleCreateComment({
        content: payload.content,
        courseId: payload.courseId,
        parentId: payload.parentId,
      });
    } else if (action === "delete" && payload.id) {
      handleDeleteComment({ id: payload.id, parentId: payload.parentId });
    }
  };

  return {
    parentComments,
    isLoadingParentComments,
    handleAction,
    page,
    handlePageChange,
  };
}
