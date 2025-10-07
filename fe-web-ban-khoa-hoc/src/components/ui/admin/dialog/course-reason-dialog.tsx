import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Button } from "../../button";
import Spinner from "../../spinner";

export const CourseReasonDialog = ({
  courseId,
  setCourseId,
  onSubmit,
  loading,
}: {
  courseId: number | null;
  setCourseId: (id: number | null) => void;
  loading: boolean | undefined;
  onSubmit: (reason: string) => void;
}) => {
  const [reason, setReason] = useState("");

  useEffect(() => {
    if (courseId) setReason("");
  }, [courseId]);

  const handleSubmit = async () => {
    const data = reason.trim();
    if (!data) {
      toast.warning("Vui lòng nhập lý do");
      return;
    }
    onSubmit(data);
  };

  return (
    <Dialog open={!!courseId} onOpenChange={() => setCourseId(null)}>
      <DialogContent aria-describedby={undefined}>
        <DialogHeader>
          <DialogTitle>Lý do</DialogTitle>
        </DialogHeader>
        <Textarea
          placeholder="Nhập lý do ..."
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          rows={4}
        />
        <DialogFooter className="mt-2">
          <Button variant="outline" onClick={() => setCourseId(null)}>
            Hủy
          </Button>
          <Button
            variant="destructive"
            onClick={() => handleSubmit()}
            disabled={loading}
          >
            {loading && <Spinner />}✅ Xác nhận
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
