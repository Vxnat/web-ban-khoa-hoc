import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import Roles from "@/constants/role";
import { useEffect, useState } from "react";
import { Button } from "../../button";
import Spinner from "../../spinner";
import { User } from "@/type/user";
export const UserRoleDialog = ({
  selectedUser,
  setSelectedUser,
  handleChangeUserRole,
}: {
  selectedUser: any;
  setSelectedUser: (user: any) => void;
  handleChangeUserRole: ({ id, role }: { id: number; role: string }) => void;
}) => {
  const [newRole, setNewRole] = useState(selectedUser?.role);

  useEffect(() => {
    if (selectedUser) setNewRole(selectedUser.role);
  }, [selectedUser]);

  return (
    <Dialog open={!!selectedUser} onOpenChange={() => setSelectedUser(null)}>
      <DialogContent aria-describedby={undefined}>
        <DialogHeader>
          <DialogTitle>Chuyển vai trò người dùng</DialogTitle>
        </DialogHeader>
        <div className="space-y-2">
          <p className="text-sm">
            Người dùng: <strong>{selectedUser?.name}</strong>
          </p>
          <Select value={newRole} onValueChange={setNewRole}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Chọn vai trò mới" />
            </SelectTrigger>
            <SelectContent>
              {Roles.filter((r) => r.value !== "all").map((r) => (
                <SelectItem key={r.value} value={r.value}>
                  {r.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => setSelectedUser(null)}>
            Hủy
          </Button>
          <Button
            onClick={() =>
              handleChangeUserRole({ id: selectedUser.id, role: newRole })
            }
          >
            Xác nhận
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
