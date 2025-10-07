import CommentCard from "../card/comment-card";
import CommentForm from "../form/comment-form";
import Pagination from "../../pagination";
import useDiscussionTab from "@/hooks/learn-course/useDiscussionTab";
import SkeletonCommentCard from "../../skeleton/user/skeleton-comment-card";
export default function CourseDiscussionTab({
  courseId,
}: {
  courseId: number | undefined;
}) {
  const {
    parentComments,
    isLoadingParentComments,
    handleAction,
    page,
    handlePageChange,
  } = useDiscussionTab({ courseId });

  return (
    <div className="space-y-6">
      {/* Đặt câu hỏi */}
      <CommentForm
        handleSubmit={(val) =>
          handleAction("create", { content: val, courseId: courseId })
        }
      />
      {/* Danh sách bình luận */}
      <div className="space-y-4">
        {isLoadingParentComments ? (
          Array.from({ length: 3 }).map((_, i) => (
            <SkeletonCommentCard key={i} />
          ))
        ) : parentComments?.data && parentComments?.data.length > 0 ? (
          parentComments?.data.map((comment) => (
            <div key={comment.id} className="space-y-2">
              <CommentCard
                key={comment.id}
                comment={comment}
                handleAction={handleAction}
              />
            </div>
          ))
        ) : (
          <div className="text-gray-500 text-sm text-center">
            Chưa có bình luận nào
          </div>
        )}
        <Pagination
          currentPage={page}
          totalPages={parentComments?.totalPages ?? 1}
          onClick={handlePageChange}
        />
      </div>
    </div>
  );
}
