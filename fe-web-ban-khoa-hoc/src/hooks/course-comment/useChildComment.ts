import { getChildComments } from "@/lib/api/courseCommentApi";
import { ChildCommentResponse } from "@/type/course-comment";
import { keepPreviousData, useQuery } from "@tanstack/react-query";

export default function useChildComment({
  courseId,
  parentId,
  showReplies,
}: {
  courseId: number;
  parentId: number;
  showReplies: boolean;
}) {
  const {
    data: childComments,
    isLoading: isLoadingChildComments,
    error: errorChildComments,
  } = useQuery<ChildCommentResponse>({
    queryKey: ["child-comments", parentId],
    queryFn: () =>
      getChildComments({
        courseId: courseId ?? 0,
        parentId,
      }),
    placeholderData: keepPreviousData,
    enabled: !!courseId && !!parentId && showReplies,
  });

  return {
    childComments,
    isLoadingChildComments,
    errorChildComments,
  };
}
