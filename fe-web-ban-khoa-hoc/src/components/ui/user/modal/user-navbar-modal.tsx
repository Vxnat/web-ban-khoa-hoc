"use client";
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "@/components/ui/popover";
import {
  CircleUserRound,
  GraduationCap,
  SquareUser,
  Landmark,
  LogOut,
  UserStar,
  UserCheck,
} from "lucide-react";
import { Button } from "../../button";
import { useRouter } from "next/navigation";
import { useUserStore } from "@/stores/useUserStore";

export default function UserNavbarModal({
  handleLogout,
}: {
  handleLogout: () => void;
}) {
  const router = useRouter();
  const authUser = useUserStore((s) => s.user);
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline">
          <CircleUserRound size={16} />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-48 space-y-2" align="end">
        {authUser?.role === "instructor" ? (
          <Button
            variant="ghost"
            className="w-full justify-start bg-linear-to-r from-[#55d8ac] to-[#0ED2F7] text-white hover:text-white hover:opacity-80"
            onClick={() => router.push("/instructor/dashboard")}
          >
            <UserCheck size={16} className="mr-2" /> Giảng viên
          </Button>
        ) : authUser?.role === "admin" ? (
          <Button
            variant="ghost"
            className="w-full justify-start bg-linear-to-r from-[#55d8ac] to-[#0ED2F7] text-white hover:text-white hover:opacity-80"
            onClick={() => router.push("/admin/dashboard")}
          >
            <UserStar size={16} className="mr-2" /> Admin
          </Button>
        ) : null}
        <Button
          variant="ghost"
          className="w-full justify-start"
          onClick={() => router.push("/dashboard/user")}
        >
          <GraduationCap size={16} className="mr-2" /> Vào học
        </Button>
        <Button
          variant="ghost"
          className="w-full justify-start"
          onClick={() => router.push("/profile")}
        >
          <SquareUser size={16} className="mr-2" /> Hồ sơ
        </Button>
        <Button
          variant="ghost"
          className="w-full justify-start"
          onClick={() => router.push("/orders")}
        >
          <Landmark size={16} className="mr-2" /> Lịch sử đơn hàng
        </Button>
        <Button
          variant="ghost"
          className="w-full justify-start text-red-500 hover:text-red-600"
          onClick={handleLogout}
        >
          <LogOut size={16} className="mr-2" /> Đăng xuất
        </Button>
      </PopoverContent>
    </Popover>
  );
}
