import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import Image from "next/image";
import courseImg from "@/public/img/course.webp";

export default function BannerCard({
  banner,
  onEdit,
  onDelete,
  toggleStatus,
  disabled,
}: {
  banner: any;
  onEdit: (banner: any) => void;
  onDelete: (banner: any) => void;
  toggleStatus: (id: number, is_active: boolean) => void;
  disabled: boolean;
}) {
  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({ id: banner.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <Card
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...(disabled ? {} : listeners)}
    >
      <CardHeader className="flex justify-between items-center">
        <h2 className="font-semibold">{banner.title}</h2>
        <Switch
          checked={banner.is_active}
          onCheckedChange={() => toggleStatus(banner.id, banner.is_active)}
        />
      </CardHeader>
      <CardContent className="space-y-2">
        <div className="relative w-full h-[250px]">
          <Image
            src={banner.image_url || courseImg}
            alt={banner.title}
            fill
            sizes="100%"
            className="rounded-md border object-cover"
          />
        </div>
        <div className="flex gap-2">
          <Button size="sm" variant="secondary" onClick={() => onEdit(banner)}>
            ✏️ Sửa
          </Button>
          <Button
            size="sm"
            variant="destructive"
            onClick={() => onDelete(banner.id)}
          >
            🗑 Xoá
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
