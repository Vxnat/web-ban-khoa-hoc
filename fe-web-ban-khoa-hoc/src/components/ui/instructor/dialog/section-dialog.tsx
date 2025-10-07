import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Loader2Icon } from "lucide-react";
import { Label } from "../../label";
import Spinner from "../../spinner";

export const SectionDialog = ({
  setSectionDialogOpen,
  sectionDialogOpen,
  newSectionTitle,
  setNewSectionTitle,
  errors,
  handleAction,
  loading,
  editingSection,
}: {
  setSectionDialogOpen: (open: boolean) => void;
  sectionDialogOpen: boolean;
  newSectionTitle: string;
  setNewSectionTitle: (title: string) => void;
  errors: any;
  handleAction: () => void;
  loading: boolean;
  editingSection: any;
}) => {
  /* Dialog Thêm hoặc sửa CHƯƠNG */
  return (
    <Dialog open={sectionDialogOpen} onOpenChange={setSectionDialogOpen}>
      <DialogContent aria-describedby={undefined}>
        <DialogHeader>
          <DialogTitle>
            {editingSection ? "Sửa chương" : "Thêm chương mới"}
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <Label>Tiêu đề</Label>
          <Input
            placeholder="Tiêu đề chương"
            value={newSectionTitle}
            onChange={(e) => setNewSectionTitle(e.target.value)}
          />
          {errors.title && (
            <p className="text-red-400 text-sm">{errors.title}</p>
          )}
        </div>
        <DialogFooter>
          <Button onClick={handleAction} disabled={loading}>
            {loading && <Spinner />}
            💾 {editingSection ? "Lưu thay đổi" : "Thêm"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
