import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogFooter,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import courseImg from "@/public/img/course.webp";
import Image from "next/image";
import { Button } from "../../button";
import Spinner from "../../spinner";
import { Label } from "../../label";

export default function BannerDialog({
  form,
  setForm,
  handleFormChange,
  errors,
  openDialog,
  setOpenDialog,
  editingBanner,
  image,
  handleAction,
  isLoading,
}: {
  form: any;
  setForm: any;
  handleFormChange: any;
  errors: any;
  openDialog: boolean;
  setOpenDialog: any;
  editingBanner: any;
  image: any;
  handleAction: any;
  isLoading: boolean;
}) {
  return (
    <Dialog open={openDialog} onOpenChange={setOpenDialog}>
      <DialogContent aria-describedby={undefined}>
        <DialogHeader>
          <DialogTitle>{editingBanner ? "Chỉnh sửa" : "Thêm mới"}</DialogTitle>
        </DialogHeader>
        <Input
          placeholder="Tiêu đề"
          name="title"
          value={form.title}
          onChange={handleFormChange}
        />
        {errors.title && (
          <span className="text-sm text-red-500">{errors.title}</span>
        )}
        <Input
          placeholder="Đường dẫn"
          name="link_url"
          value={form.link_url}
          onChange={handleFormChange}
        />
        {errors.link_url && (
          <span className="text-sm text-red-500">{errors.link_url}</span>
        )}
        <Input
          type="file"
          name="image_url"
          accept="image/*"
          onChange={handleFormChange}
        />
        {errors.image_url && (
          <span className="text-sm text-red-500">{errors.image_url}</span>
        )}
        {image && (
          <div className="relative w-full h-[300px]">
            <Image
              src={image || courseImg}
              alt={"preview"}
              fill
              sizes="100%"
              className="rounded-md object-cover"
            />
          </div>
        )}
        <div className="flex items-center gap-2">
          <Switch
            id="active"
            checked={form.is_active}
            value={form.is_active}
            className="cursor-pointer"
            onCheckedChange={(val) =>
              setForm((prev: any) => ({ ...prev, is_active: val }))
            }
          />
          <Label htmlFor="active" className="cursor-pointer">
            Kích hoạt
          </Label>
          {errors.is_active && (
            <span className="text-sm text-red-500">{errors.is_active}</span>
          )}
        </div>

        <DialogFooter>
          <Button onClick={handleAction} disabled={isLoading}>
            {isLoading && <Spinner />} 💾 Lưu
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
