import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { format } from "date-fns";
import { Lock, Unlock } from "lucide-react";
import Roles from "@/constants/role";
import getUserRoleColor from "@/utils/UserRoleColor";

export default function UserCard({
  user,
  setSelectedUser,
  handleToggleUserStatus,
  isPendingToggle,
}: {
  user: any;
  setSelectedUser: (user: any) => void;
  handleToggleUserStatus: (params: { id: number; status: string }) => void;
  isPendingToggle: boolean;
}) {
  return (
    <Card className="shadow-sm">
      <CardHeader>
        <CardTitle className="text-lg">{user.name}</CardTitle>
        <p className="text-sm text-muted-foreground">{user.email}</p>
      </CardHeader>
      <CardContent className="space-y-2 text-sm">
        <div>
          <b>Vai trò:</b>{" "}
          <span
            className={`inline-block text-xs px-2 py-1 rounded-full font-medium ${getUserRoleColor(
              user.role
            )}`}
          >
            {Roles.find((r: any) => r.value === user.role)?.label}
          </span>
        </div>
        <div>
          <b>Ngày tạo:</b> {format(new Date(user.created_at), "dd/MM/yyyy")}
        </div>
        <div>
          <b>Trạng thái:</b>{" "}
          {user.status === "active" ? (
            <span className="text-green-500">Đang hoạt động</span>
          ) : (
            <span className="text-red-500">Đã bị khóa</span>
          )}
        </div>
        {user.role !== "admin" && (
          <div className="flex gap-2 pt-2">
            <Button
              size="sm"
              variant="outline"
              onClick={() => setSelectedUser(user)}
            >
              Chuyển vai trò
            </Button>
            <Button
              size="sm"
              variant="ghost"
              onClick={() =>
                handleToggleUserStatus({
                  id: user.id,
                  status: user.status,
                })
              }
              title={
                user.status === "blocked"
                  ? "Mở khoá tài khoản"
                  : "Khoá tài khoản"
              }
              disabled={isPendingToggle}
            >
              {user.status === "blocked" ? (
                <Unlock className="w-4 h-4 text-green-500" />
              ) : (
                <Lock className="w-4 h-4 text-red-500" />
              )}
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
