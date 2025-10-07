"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarImage } from "@/components/ui/avatar";
import instructorImage from "@/public/img/teacher.png";
import {
  LayoutDashboard,
  BookOpen,
  Users,
  Star,
  DollarSign,
  Ticket,
  Bell,
  Menu,
  X,
  Moon,
  Sun,
  LogOut,
  Landmark,
  House,
} from "lucide-react";
import { withAuth } from "@/components/hoc/withAuth";
import { useUserStore } from "@/stores/useUserStore";
import useSidebar from "@/hooks/sidebar/useSidebar";

const navSections = [
  {
    title: "Trang chủ",
    items: [
      {
        label: "Dashboard",
        href: "/instructor/dashboard",
        icon: LayoutDashboard,
      },
    ],
  },
  {
    title: "Quản lý",
    items: [
      {
        label: "Khóa học",
        href: "/instructor/courses",
        icon: BookOpen,
      },
      {
        label: "Học viên",
        href: "/instructor/students",
        icon: Users,
      },
      { label: "Đánh giá", href: "/instructor/ratings", icon: Star },
      {
        label: "Mã giảm giá",
        href: "/instructor/discounts",
        icon: Ticket,
      },
    ],
  },
  {
    title: "Kinh doanh",
    items: [
      {
        label: "Doanh thu",
        href: "/instructor/revenues",
        icon: DollarSign,
      },
      {
        label: "Rút tiền",
        href: "/instructor/withdraw",
        icon: Landmark,
      },
    ],
  },
  {
    title: "Hệ thống",
    items: [
      {
        label: "Thông báo",
        href: "/instructor/notifications",
        icon: Bell,
      },
    ],
  },
];

function InstructorLayout({ children }: { children: React.ReactNode }) {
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
                <AvatarImage src={instructorImage.src} />
              </Avatar>
              <div>
                <p className="text-sm font-semibold leading-none">
                  {authUser?.email}
                </p>
                <p className="text-xs text-muted-foreground">Giảng viên</p>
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

export default withAuth(InstructorLayout, { allowedRoles: ["instructor"] });
