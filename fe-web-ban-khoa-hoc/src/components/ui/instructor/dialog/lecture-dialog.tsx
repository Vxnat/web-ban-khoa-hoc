import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "../../label";
import { Checkbox } from "../../checkbox";
import Spinner from "../../spinner";
import { Lecture } from "@/type/lecture";

export const LectureDialog = ({
  setLectureDialogOpen,
  lectureDialogOpen,
  errors,
  handleAction,
  loading,
  editingLecture,
  lectureForm,
  setLectureForm,
  handleLectureFormChange,
  lectureVideo,
  removeSelectedVideo,
}: {
  setLectureDialogOpen: (open: boolean) => void;
  lectureDialogOpen: boolean;
  errors: any;
  handleAction: () => void;
  loading: boolean;
  editingLecture: any;
  lectureForm: Lecture;
  setLectureForm: (form: any) => void;
  handleLectureFormChange: (e: any) => void;
  lectureVideo: string | null;
  removeSelectedVideo: () => void;
}) => {
  /* Dialog Thêm hoặc sửa BÀI GIẢNG */
  return (
    <Dialog open={lectureDialogOpen} onOpenChange={setLectureDialogOpen}>
      <DialogContent aria-describedby={undefined}>
        <DialogHeader>
          <DialogTitle>
            {editingLecture ? "Chỉnh sửa bài giảng" : "Thêm bài giảng mới"}
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <Label>Tiêu đề</Label>
          <Input
            placeholder="Tiêu đề"
            name="title"
            value={lectureForm?.title}
            onChange={handleLectureFormChange}
          />
          {errors.title && (
            <p className="text-red-400 text-sm">{errors.title}</p>
          )}
          <span className="flex gap-2">
            <Label htmlFor="preview_allowed" className="cursor-pointer">
              Cho phép xem trước
            </Label>
            <Checkbox
              id="preview_allowed"
              checked={lectureForm?.preview_allowed}
              onCheckedChange={(checked) => {
                return setLectureForm((prev: any) => ({
                  ...prev,
                  preview_allowed: checked,
                }));
              }}
            />
            {errors.preview_allowed && (
              <p className="text-red-400 text-sm">{errors.preview_allowed}</p>
            )}
          </span>
          <Label>Video</Label>
          <Input
            type="file"
            name="video_url"
            accept="video/*"
            onChange={handleLectureFormChange}
          />
          {errors.video_url && (
            <p className="text-red-400 text-sm">{errors.video_url}</p>
          )}
          {lectureVideo && (
            <>
              <div className="relative">
                <video
                  src={lectureVideo}
                  className="w-full rounded border"
                  muted
                  playsInline
                  preload="metadata"
                />
              </div>
              <Button
                size="sm"
                variant="destructive"
                onClick={() => removeSelectedVideo()}
              >
                Xóa video
              </Button>
            </>
          )}
        </div>
        <DialogFooter>
          <Button onClick={handleAction} disabled={loading}>
            {loading && <Spinner />}
            💾 {editingLecture ? "Lưu thay đổi" : "Thêm"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
