import {
  Dialog,
  DialogHeader,
  DialogTitle,
  DialogContent,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "../../button";
import Spinner from "../../spinner";

export default function CategoryDialog({
  openDialog,
  setOpenDialog,
  form,
  errors,
  loading,
  handleFormChange,
  handleAddOrUpdate,
}: {
  openDialog: boolean;
  setOpenDialog: (open: boolean) => void;
  form: any;
  errors: any;
  loading: boolean;
  handleFormChange: (key: string, value: any) => void;
  handleAddOrUpdate: () => void;
}) {
  return (
    <Dialog open={openDialog} onOpenChange={setOpenDialog}>
      <DialogContent aria-describedby={undefined}>
        <DialogHeader>
          <DialogTitle>
            {form.edit_id
              ? "Chỉnh sửa danh mục"
              : form.parent_id
              ? "Thêm danh mục con"
              : "Thêm danh mục mới"}
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-2">
          <Input
            placeholder="Nhập tên danh mục"
            value={form.name}
            onChange={(e) => handleFormChange("name", e.target.value)}
          />
          {errors.name && <p className="text-sm text-red-500">{errors.name}</p>}
        </div>
        <DialogFooter>
          <Button onClick={handleAddOrUpdate} disabled={loading}>
            {loading && <Spinner />}
            Lưu
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
