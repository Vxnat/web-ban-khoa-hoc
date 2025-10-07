import { format } from "date-fns";
import { Avatar, AvatarFallback, AvatarImage } from "../../avatar";
import { Edit2, MessageCircle, Reply, Trash2 } from "lucide-react";
import {
  ActionPayload,
  ActionType,
  CourseComment,
} from "@/type/course-comment";
import avatarImg from "@/public/img/user.avif";
import { Button } from "../../button";
import useChildComment from "@/hooks/course-comment/useChildComment";
import { useState } from "react";
import Spinner from "../../spinner";
import ErrorAlert from "../../error-alert";
import { useUserStore } from "@/stores/useUserStore";
import CommentForm from "../form/comment-form";

function CommentCard({
  comment,
  handleAction,
}: {
  comment: CourseComment;
  handleAction: (action: ActionType, payload: ActionPayload) => void;
}) {
  const currentUser = useUserStore((s) => s.user);
  const [showReplies, setShowReplies] = useState(false);
  const [showCommentForm, setShowCommentForm] = useState(false);
  const [editComment, setEditComment] = useState(false);
  const { childComments, isLoadingChildComments, errorChildComments } =
    useChildComment({
      courseId: comment.course_id,
      parentId: comment.id,
      showReplies,
    });

  const handleSubmit = (val: string) => {
    if (editComment) {
      handleAction("update", {
        id: comment.id,
        content: val,
        parentId: comment.parent_id,
      });
      setEditComment(false);
    } else {
      handleAction("reply", {
        content: val,
        parentId: comment.id,
        courseId: comment.course_id,
      });
      !showReplies && setShowReplies(true);
    }
  };
  return (
    <div
      className="flex gap-3 border border-gray-100 shadow rounded-lg p-2 w-full"
      style={{
        pointerEvents: comment.isPending ? "none" : "auto",
        opacity: comment.isPending ? 0.5 : 1,
      }}
    >
      <Avatar className="h-8 w-8">
        <AvatarImage src={comment.user.avatar_url || avatarImg.src} />
        <AvatarFallback>{comment.user.name}</AvatarFallback>
      </Avatar>
      <div className="flex-1">
        <p className="font-medium text-sm">
          {currentUser?.uid === comment.user.id ? "Bạn" : comment.user.name}
        </p>
        <p className={`text-sm text-gray-600`}>{comment.content}</p>
        <div className="flex flex-wrap items-center text-xs text-gray-500 mt-1">
          <span>{format(new Date(comment.created_at), "dd/MM/yyyy")}</span>
          <Button
            variant="link"
            size="sm"
            className={`hover:underline flex items-center gap-1 text-[12px] ${
              editComment && "hidden"
            }`}
            onClick={() => setShowCommentForm(!showCommentForm)}
          >
            <Reply size={14} /> Trả lời
          </Button>
          {comment.reply_count > 0 && (
            <Button
              variant="link"
              size="sm"
              className={`hover:underline flex items-center gap-1 text-[12px] ${
                showReplies && "hidden"
              }`}
              onClick={() => setShowReplies(true)}
            >
              {isLoadingChildComments ? (
                <Spinner />
              ) : (
                <MessageCircle size={14} />
              )}
              Xem {comment.reply_count} phản hồi
            </Button>
          )}

          {currentUser?.uid === comment.user.id && (
            <div className="flex items-center">
              <Button
                size="sm"
                variant="link"
                className={`hover:underline flex items-center gap-1 text-[12px] ${
                  (editComment || showCommentForm) && "hidden"
                }`}
                onClick={() => setEditComment(true)}
              >
                <Edit2 size={14} /> Sửa
              </Button>
              <Button
                size="sm"
                variant="link"
                className="hover:underline flex items-center gap-1 text-red-500 text-[12px]"
                onClick={() =>
                  handleAction("delete", {
                    id: comment.id,
                    parentId: comment.parent_id,
                  })
                }
              >
                <Trash2 size={14} /> Xóa
              </Button>
            </div>
          )}
        </div>
        {/* Comment form */}
        {(showCommentForm || editComment) && (
          <div className="mt-2">
            <CommentForm
              placeholder="Trả lời..."
              initialValue={editComment ? comment.content : ""}
              editComment={editComment}
              setEditComment={setEditComment}
              handleSubmit={handleSubmit}
            />
          </div>
        )}
        {/* Replies */}
        <div className="space-y-3 mt-1">
          {errorChildComments ? (
            <ErrorAlert message="Không tải được phản hồi" />
          ) : (
            showReplies &&
            childComments?.data.map((childComment) => (
              <CommentCard
                key={childComment.id}
                comment={childComment}
                handleAction={handleAction}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default CommentCard;
