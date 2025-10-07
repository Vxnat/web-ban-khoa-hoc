"use client";
import React, { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  ChevronDown,
  GraduationCap,
  Landmark,
  LogOut,
  Menu,
  ShoppingCart,
  User,
  UserCheck,
  UserStar,
  X,
} from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import logoImg from "@/public/img/logo.png";
import Image from "next/image";
import DropdownMenu from "../ui/user/dropdown-menu/dropdown-menu";
import styles from "@/styles/dropdown-menu/DropdownMenu.module.css";
import UserNotification from "../ui/user/noti/user-notification";
import UserNavbarModal from "../ui/user/modal/user-navbar-modal";
import {
  Drawer,
  DrawerTrigger,
  DrawerContent,
  DrawerClose,
} from "@/components/ui/drawer-custom";
import { DialogTitle } from "../ui/dialog";
import { signOut } from "@/lib/service/authService";
import { useUserStore } from "@/stores/useUserStore";
import { showConfirm } from "@/utils/Notification";
import useCategoryTree from "@/hooks/category/useCategoryTree";
import useAllCategories from "@/hooks/category/useAllCategories";

export default function Navbar() {
  const router = useRouter();
  const authUser = useUserStore((s) => s.user);
  const isAuth = useUserStore((s) => s.token);
  const pathName = usePathname();
  const [keyword, setKeyword] = useState("");
  const [openDrawer, setOpenDrawer] = useState(false);
  const { menu: menuTree } = useCategoryTree();
  const { categories: menu } = useAllCategories(8);

  const handleLogout = () => {
    try {
      setOpenDrawer(false);
      showConfirm({
        title: "Đăng xuất",
        message: "Bạn có chắc chắn không ?",
      }).then(async (result) => {
        if (result.isConfirmed) {
          await signOut();
        }
      });
    } catch (error) {
      throw error;
    }
  };

  useEffect(() => {
    setOpenDrawer(false);
  }, [pathName]);

  return (
    <Drawer open={openDrawer} onOpenChange={setOpenDrawer}>
      {/* HEADER */}
      <div className="sticky top-0 z-40 bg-white shadow-md px-6 py-4 flex items-center justify-between">
        <Link href="/" className="relative w-12 h-12">
          <Image
            src={logoImg}
            alt="logo"
            fill
            className="object-cover rounded-md"
          />
        </Link>

        <div className="hidden md:flex flex-1 items-center gap-1 px-1">
          <div className={`${styles.category}`}>
            <Button variant="ghost" className="flex items-center gap-1">
              <span className={styles.title}>Danh mục</span>
              <ChevronDown size={16} />
            </Button>
            <div className={styles.listCategory}>
              <DropdownMenu data={menuTree?.data || []} />
            </div>
          </div>

          <Input
            placeholder="Tìm kiếm khóa học..."
            className="w-full"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            onKeyDown={(e) =>
              e.key === "Enter" && router.push(`/search?keyword=${keyword}`)
            }
          />
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden md:flex gap-4 items-center">
            {isAuth ? (
              <React.Fragment>
                <UserNotification />
                <Button variant="outline" onClick={() => router.push("/cart")}>
                  <ShoppingCart size={16} />
                </Button>
                <UserNavbarModal handleLogout={handleLogout} />
              </React.Fragment>
            ) : (
              <Button
                onClick={() => router.push("/auth")}
                className="ml-2 bg-gradient-to-r from-[#1FA2FF] via-[#12D8FA] to-[#adffa6] hover:opacity-80 text-white"
              >
                Đăng nhập
              </Button>
            )}
          </div>

          {isAuth && (
            <span className="md:hidden">
              <UserNotification />
            </span>
          )}

          <DrawerTrigger asChild>
            <Button className="md:hidden bg-linear-to-r from-[#4CB8C4] to-[#93F9B9]">
              <Menu size={24} />
            </Button>
          </DrawerTrigger>
        </div>
      </div>

      {/* NAV BAR CATEGORIES Desktop */}
      <ul className="hidden md:flex items-center justify-center gap-6 bg-gradient-to-r from-[#4CB8C4] to-[#93F9B9] py-2">
        {menu?.data?.map((cat) => (
          <li key={cat.id} className="text-white font-semibold hover:underline">
            <Link href={`/search?category=${cat.id}`}>{cat.name}</Link>
          </li>
        ))}
      </ul>

      {/* DRAWER CONTENT FOR MOBILE */}
      <DrawerContent
        className="flex flex-col p-6"
        dir="ltr"
        aria-describedby={undefined}
      >
        <DialogTitle className="sr-only">Mobile Navigation</DialogTitle>
        <div className="flex items-center justify-between mb-4">
          <Link href="/" className="text-xl font-bold">
            Trang chủ
          </Link>
          <DrawerClose asChild>
            <Button variant="ghost">
              <X size={24} />
            </Button>
          </DrawerClose>
        </div>

        <Input
          placeholder="Tìm kiếm khóa học..."
          className="w-full mb-4"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          onKeyDown={(e) =>
            e.key === "Enter" && router.push(`/search?keyword=${keyword}`)
          }
        />

        {!isAuth && (
          <Button
            variant="default"
            className="w-full mb-2 bg-gradient-to-r from-[#1FA2FF] via-[#12D8FA] to-[#adffa6] hover:opacity-80 text-white"
            onClick={() => router.push("/auth")}
          >
            Đăng nhập
          </Button>
        )}

        <div className="flex flex-col items-center mt-auto gap-2">
          {isAuth && (
            <React.Fragment>
              {authUser?.role === "instructor" ? (
                <Button
                  variant="outline"
                  className="w-full bg-linear-to-r from-[#55d8ac] to-[#0ED2F7] text-white"
                  onClick={() => router.push("/instructor/dashboard")}
                >
                  <UserCheck size={16} className="mr-2" /> Giảng viên
                </Button>
              ) : authUser?.role === "admin" ? (
                <Button
                  variant="outline"
                  className="w-full bg-linear-to-r from-[#55d8ac] to-[#0ED2F7] text-white"
                  onClick={() => router.push("/admin/dashboard")}
                >
                  <UserStar size={16} className="mr-2" /> Admin
                </Button>
              ) : null}
              <Button
                variant="outline"
                className="w-full"
                onClick={() => router.push("/cart")}
              >
                <ShoppingCart size={16} />
                Giỏ hàng
              </Button>
              <Button
                variant="outline"
                onClick={() => router.push("/dashboard/user")}
                className="w-full"
              >
                <GraduationCap size={16} /> Vào học
              </Button>
              <Button
                variant="outline"
                onClick={() => router.push("/profile")}
                className="w-full"
              >
                <User size={16} /> Hồ sơ
              </Button>
              <Button
                variant="outline"
                onClick={() => router.push("/orders")}
                className="w-full"
              >
                <Landmark size={16} /> Lịch sử đơn hàng
              </Button>
              <Button
                variant="destructive"
                onClick={handleLogout}
                className="w-full"
              >
                <LogOut size={16} /> Đăng xuất
              </Button>
            </React.Fragment>
          )}
        </div>
      </DrawerContent>
    </Drawer>
  );
}
