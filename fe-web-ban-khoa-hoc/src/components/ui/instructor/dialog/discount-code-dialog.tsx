import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "../../input";
import { CourseSelect } from "../course-select/course-select";
import { Button } from "../../button";
import Spinner from "../../spinner";
import { DatePickerInput } from "../../date/DatePickerInput";
import { DiscountCodeForm } from "@/type/discount-code";

export const DiscountCodeDialog = ({
  open,
  setOpen,
  form,
  setForm,
  errors,
  editingCode,
  handleAction,
}: {
  open: boolean;
  setOpen: (open: boolean) => void;
  form: DiscountCodeForm;
  setForm: (form: any) => void;
  errors: any;
  editingCode: DiscountCodeForm | null;
  handleAction: () => void;
}) => {
  // Xử lý dữ liệu form thay đổi
  const handleFormChange = (e: any) => {
    const { name } = e.target;
    let value = e.target.value;
    if (name === "value" || name === "max_usage")
      value = value ? parseInt(value) : null;
    setForm((prev: any) => ({ ...prev, [name]: value }));
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="sm:max-w-md" aria-describedby={undefined}>
        <DialogHeader>
          <DialogTitle>
            {editingCode ? "Chỉnh sửa mã giảm giá" : "Tạo mã giảm giá"}
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-3">
          <Label>Mã giảm giá</Label>
          <Input
            value={form.code}
            name="code"
            placeholder="Mã giảm giá"
            onChange={handleFormChange}
          />
          {errors.code && <p className="text-red-400 text-sm">{errors.code}</p>}
          <Label>Khóa học</Label>
          <CourseSelect
            value={form.course_id}
            onCourseSelect={(id) => setForm({ ...form, course_id: id })}
          />
          {errors.course_id && (
            <p className="text-red-400 text-sm">{errors.course_id}</p>
          )}
          <Label>Giá trị</Label>
          <Input
            value={form.value}
            type="number"
            placeholder="Giá trị"
            min={5000}
            name="value"
            onChange={handleFormChange}
          />
          {errors.value && (
            <p className="text-red-400 text-sm">{errors.value}</p>
          )}
          <Label>Số lượt dùng</Label>
          <Input
            name="max_usage"
            type="number"
            min={1}
            placeholder="Không giới hạn"
            value={form.max_usage ?? ""}
            onChange={handleFormChange}
          />
          {errors.max_usage && (
            <p className="text-red-400 text-sm">{errors.max_usage}</p>
          )}
          <Label>Ngày hết hạn</Label>
          <DatePickerInput
            placeholder="Chọn ngày hết hạn"
            value={form.expired_at ? new Date(form.expired_at) : null}
            onChange={(val) => setForm({ ...form, expired_at: val })}
          />
          {errors.expired_at && (
            <p className="text-red-400 text-sm">{errors.expired_at}</p>
          )}
          <div className="flex items-center gap-2">
            <Switch
              checked={form.is_active}
              onCheckedChange={(val) => setForm({ ...form, is_active: val })}
            />
            <Label className="text-sm">Kích hoạt</Label>
          </div>
          {errors.is_active && (
            <p className="text-red-400 text-sm">{errors.is_active}</p>
          )}
          <Button onClick={handleAction}>
            {editingCode ? "✅ Lưu thay đổi" : "💾 Lưu mã"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
