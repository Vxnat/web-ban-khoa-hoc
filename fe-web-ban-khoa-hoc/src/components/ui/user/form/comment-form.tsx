import { useState } from "react";
import { Button } from "../../button";
import { Textarea } from "../../textarea";

export default function CommentForm({
  placeholder,
  initialValue,
  editComment,
  setEditComment,
  handleSubmit,
}: {
  placeholder?: string;
  initialValue?: string;
  editComment?: boolean;
  setEditComment?: (value: boolean) => void;
  handleSubmit: (comment: string) => void;
}) {
  const [newComment, setNewComment] = useState(initialValue || "");

  return (
    <div>
      <Textarea
        placeholder={placeholder || "Bình luận..."}
        value={newComment}
        onChange={(e) => setNewComment(e.target.value)}
        className="mt-2"
      />
      <div className="flex justify-end mt-2 gap-2">
        {initialValue && (
          <Button
            size="sm"
            variant="destructive"
            className="bg-linear-to-r from-[#e53935] to-[#e35d5b] hover:opacity-80"
            onClick={() => {
              setEditComment && setEditComment(false);
            }}
          >
            Hủy
          </Button>
        )}
        <Button
          size="sm"
          onClick={() => {
            handleSubmit(newComment);
            setNewComment("");
          }}
          className="bg-linear-to-r from-[#50C9C3] to-[#96DEDA] hover:opacity-80"
          disabled={!newComment.length}
        >
          {editComment ? "Xác nhận" : "Gửi bình luận"}
        </Button>
      </div>
    </div>
  );
}
