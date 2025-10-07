"use client";

import { useState } from "react";
import { Rating } from "@smastrom/react-rating";
import "@smastrom/react-rating/style.css";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import z from "zod";
import { createRatingSchema } from "@/validation/ratingValidation";
import { SubmitHandler, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { createCourseRating } from "@/lib/api/ratingApi";
import { showSuccess } from "@/utils/Notification";
import Spinner from "../../spinner";
import { Send } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";

type FormRateData = z.infer<typeof createRatingSchema>;

export default function ReviewDialog({ courseId }: { courseId: number }) {
  const queryClient = useQueryClient();
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [open, setOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const tooltips = ["Không đáng mua", "Tệ", "Bình thường", "Tốt", "Tuyệt vời"];

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormRateData>({
    resolver: zodResolver(createRatingSchema),
  });

  const onSubmitRating: SubmitHandler<FormRateData> = async (data) => {
    // 👉 Gửi API ở đây
    try {
      setIsLoading(true);
      await createCourseRating({
        courseId,
        data: { stars: rating, comment: data.comment },
      });
      showSuccess({
        title: "Đánh giá thành công!",
        message: "Cảm ơn bạn đã đánh giá khóa học.",
      });
      setOpen(false);
      queryClient.invalidateQueries({ queryKey: ["checkUserRated"] });
    } catch (error) {
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          variant="outline"
          className="bg-linear-to-r from-[#fc871a] to-[#f7b733] text-white border-0 hover:opacity-90 hover:text-white"
        >
          Đánh giá khóa học
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md" aria-describedby={undefined}>
        <DialogHeader>
          <DialogTitle>Đánh giá khóa học</DialogTitle>
          <DialogDescription>
            Chọn số sao và viết nhận xét của bạn.
          </DialogDescription>
        </DialogHeader>

        {/* Star Rating */}
        <div className="flex flex-col items-center gap-2">
          <Rating
            style={{ maxWidth: 180 }}
            value={rating}
            onChange={setRating}
            items={5} // số sao
          />
          <p className="text-sm text-gray-600 font-semibold italic">
            {rating > 0 && `${tooltips[rating - 1]}`}
          </p>
        </div>

        {/* Comment box */}
        <Textarea
          {...register("comment")}
          placeholder="Viết nhận xét của bạn..."
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          className="mt-3"
        />
        {errors.comment && (
          <p className="text-sm text-red-500">{errors.comment.message}</p>
        )}

        <div className="flex justify-end gap-2 mt-4">
          <Button
            disabled={isLoading}
            variant={"outline"}
            className="bg-orange-400 text-white hover:bg-orange-300 hover:text-white"
            onClick={handleSubmit(onSubmitRating)}
          >
            {isLoading && <Spinner />}
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
