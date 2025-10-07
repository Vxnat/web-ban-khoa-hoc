"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarImage } from "@/components/ui/avatar";
import {
  LayoutDashboard,
  BookOpen,
  Users,
  Bell,
  Menu,
  X,
  Moon,
  Sun,
  LogOut,
  PiggyBank,
  Landmark,
  Folder,
  GalleryHorizontalEnd,
  BookMarked,
  House,
} from "lucide-react";
import adminImg from "@/public/img/admin.jpg";
import { withAuth } from "@/components/hoc/withAuth";
import { useUserStore } from "@/stores/useUserStore";
import useSidebar from "@/hooks/sidebar/useSidebar";

const navSections = [
  {
    title: "Trang chủ",
    items: [
      {
        label: "Dashboard",
        href: "/admin/dashboard",
        icon: LayoutDashboard,
      },
    ],
  },
  {
    title: "Quản lý",
    items: [
      {
        label: "Khóa học",
        href: "/admin/courses",
        icon: BookMarked,
      },
      {
        label: "Người dùng",
        href: "/admin/users",
        icon: Users,
      },
      { label: "Danh mục", href: "/admin/categories", icon: Folder },
      {
        label: "Banner",
        href: "/admin/banners",
        icon: GalleryHorizontalEnd,
      },
    ],
  },
  {
    title: "Kinh doanh",
    items: [
      {
        label: "Doanh thu",
        href: "/admin/revenues",
        icon: PiggyBank,
      },
      {
        label: "Thanh toán",
        href: "/admin/payments",
        icon: Landmark,
      },
    ],
  },
  {
    title: "Hệ thống",
    items: [
      {
        label: "Thông báo",
        href: "/admin/notifications",
        icon: Bell,
      },
    ],
  },
];

function AdminLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const authUser = useUserStore((s) => s.user);
  const {
    collapsed,
    setCollapsed,
    isDark,
    toggleTheme,
    removeDarkTheme,
    handleLogout,
  } = useSidebar();

  return (
    <div className="flex h-screen overflow-hidden bg-background text-foreground transition-colors duration-300">
      <aside
        className={cn(
          "bg-white dark:bg-zinc-900 border-r transition-all duration-500 ease-in-out shadow-sm",
          collapsed ? "w-16" : "w-60"
        )}
      >
        <div className="flex items-center justify-between px-4 py-3 border-b">
          {!collapsed && (
            <div className="flex items-center gap-3 transition-opacity duration-300">
              <Avatar className="w-10 h-10">
                <AvatarImage src={adminImg.src} />
              </Avatar>
              <div>
                <p className="text-sm font-semibold leading-none">
                  {authUser?.email}
                </p>
                <p className="text-xs text-muted-foreground">Admin</p>
              </div>
            </div>
          )}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setCollapsed(!collapsed)}
            className="ml-auto"
          >
            {collapsed ? (
              <Menu className="w-5 h-5" />
            ) : (
              <X className="w-5 h-5" />
            )}
          </Button>
        </div>

        <nav className="px-2 py-4 space-y-4">
          {navSections.map((section, i) => (
            <div key={i} className="space-y-1">
              {!collapsed && (
                <div className="text-xs text-muted-foreground font-semibold px-3 mb-1 uppercase">
                  {section.title}
                </div>
              )}
              {section.items.map(({ label, href, icon: Icon }) => {
                const active = pathname?.startsWith(href);
                return (
                  <Link
                    key={href}
                    href={href}
                    className={cn(
                      "relative group flex items-center gap-2 px-3 py-2 rounded-md text-sm transition-all",
                      active
                        ? "bg-muted text-primary border-l-4 border-primary"
                        : "hover:bg-muted text-muted-foreground border-l-4 border-transparent",
                      collapsed && "justify-center px-0"
                    )}
                  >
                    <Icon className="w-4 h-4" />
                    {!collapsed && <span>{label}</span>}
                    {collapsed && (
                      <span className="absolute left-full ml-2 px-2 py-1 text-xs rounded bg-black text-white opacity-0 group-hover:opacity-100 transition-opacity">
                        {label}
                      </span>
                    )}
                  </Link>
                );
              })}
            </div>
          ))}
        </nav>
      </aside>

      <div className="flex flex-col flex-1">
        <header className="flex items-center justify-between p-4 border-b bg-white dark:bg-zinc-900 transition-colors">
          <h1 className="text-base font-semibold">Bảng điều khiển</h1>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" onClick={toggleTheme}>
              {isDark ? (
                <Sun className="w-5 h-5" />
              ) : (
                <Moon className="w-5 h-5" />
              )}
            </Button>
            <Button
              size="sm"
              variant="ghost"
              onClick={() => {
                router.push("/");
                removeDarkTheme();
              }}
            >
              <House className="w-4 h-4 mr-2" />
              Trang chủ
            </Button>
            <Button size="sm" variant="outline" onClick={handleLogout}>
              <LogOut className="w-4 h-4 mr-2" />
              Đăng xuất
            </Button>
          </div>
        </header>

        <main className="p-6 overflow-auto min-h-0 transition-colors duration-300">
          {children}
        </main>
      </div>
    </div>
  );
}

export default withAuth(AdminLayout, { allowedRoles: ["admin"] });
