import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogFooter,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectItem,
  SelectTrigger,
  SelectValue,
  SelectContent,
} from "@/components/ui/select";
import Roles from "@/constants/role";
import { Button } from "../../button";
import Spinner from "../../spinner";

export default function NotificationDialog({
  open,
  setOpen,
  form,
  errors,
  handleFormChange,
  handleSubmit,
  editNoti,
}: {
  open: boolean;
  setOpen: (open: boolean) => void;
  form: any;
  errors: Record<string, string>;
  handleFormChange: (key: string, value: any) => void;
  handleSubmit: () => void;
  editNoti: any;
}) {
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="space-y-4" aria-describedby={undefined}>
        <DialogHeader>
          <DialogTitle>{editNoti ? "Chỉnh sửa" : "Tạo"} Thông báo</DialogTitle>
        </DialogHeader>

        <div className="space-y-3">
          <div className="space-y-2">
            <Label>Tiêu đề</Label>
            <Input
              name="title"
              placeholder="Tiêu đề"
              value={form.title}
              onChange={(e) => handleFormChange("title", e.target.value)}
            />
          </div>
          {errors.title && (
            <p className="text-sm text-red-500">{errors.title}</p>
          )}
          <div className="space-y-2">
            <Label>Nội dung</Label>
            <Textarea
              rows={4}
              name="message"
              placeholder="Nội dung"
              value={form.content}
              onChange={(e) => handleFormChange("content", e.target.value)}
            />
          </div>
          {errors.content && (
            <p className="text-sm text-red-500">{errors.content}</p>
          )}
          <Label>Gửi đến</Label>
          <Select
            value={form.target_role}
            onValueChange={(val) => handleFormChange("target_role", val)}
          >
            <SelectTrigger>
              <SelectValue placeholder="Vai trò nhận" />
            </SelectTrigger>
            <SelectContent>
              {Roles.map((r) => (
                <SelectItem key={r.value} value={r.value}>
                  {r.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.target_role && (
            <p className="text-sm text-red-500">{errors.target_role}</p>
          )}
          <div className="flex items-center gap-2">
            <Label htmlFor="is_important" className="cursor-pointer">
              Quan trọng ?
            </Label>
            <Switch
              id="is_important"
              className="cursor-pointer"
              checked={form.is_important}
              onCheckedChange={(val) => handleFormChange("is_important", val)}
            />
            {errors.is_important && (
              <p className="text-sm text-red-500">{errors.is_important}</p>
            )}
          </div>
        </div>

        <DialogFooter>
          <Button onClick={handleSubmit} disabled={false}>
            {false && <Spinner />}
            💾 Lưu
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
