import Roles from "@/constants/role";
import { GlobalNotification } from "@/type/notification";
import { Button } from "../../button";

export default function NotificationCard({
  n,
  handleOpenDialog,
  handleDelete,
}: {
  n: GlobalNotification;
  handleOpenDialog: (notification: GlobalNotification) => void;
  handleDelete: (id: number) => void;
}) {
  return (
    <div className="border p-4 rounded-md shadow-sm bg-background">
      <div className="flex justify-between items-start">
        <div>
          <h2 className="font-semibold">
            {n.title}
            {n.is_important && <span className="ml-2">⚠️</span>}
          </h2>
          <p className="text-sm text-muted-foreground">{n.content}</p>
          <div className="text-xs text-muted-foreground mt-1">
            🎯{" "}
            {Roles.find((r) => r.value === n.target_role)?.label.toUpperCase()}{" "}
            | 🕒 {new Date(n.created_at).toLocaleDateString("vi-VN")}
          </div>
        </div>
        <div className="flex gap-2">
          <Button
            size="sm"
            variant="outline"
            onClick={() => handleOpenDialog(n)}
          >
            ✏️
          </Button>
          <Button
            size="sm"
            variant="destructive"
            onClick={() => handleDelete(n.id)}
          >
            🗑
          </Button>
        </div>
      </div>
    </div>
  );
}
