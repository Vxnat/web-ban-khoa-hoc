import { useEffect, useState } from "react";
import { showConfirm } from "@/utils/Notification";
import { signOut } from "@/lib/service/authService";
export default function useSidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("sidebar_collapsed");
    if (stored) setCollapsed(stored === "true");
    const theme =
      localStorage.getItem("theme") ??
      (window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light");
    document.documentElement.classList.toggle("dark", theme === "dark");
    setIsDark(theme === "dark");
  }, []);

  useEffect(() => {
    localStorage.setItem("sidebar_collapsed", String(collapsed));
  }, [collapsed]);

  const toggleTheme = () => {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
  };

  const removeDarkTheme = () => {
    document.documentElement.classList.remove("dark");
    localStorage.setItem("theme", "light");
  };

  const handleLogout = () => {
    try {
      showConfirm({
        title: "Đăng xuất",
        message: "Bạn có chắc chắn không ?",
      }).then(async (result) => {
        if (result.isConfirmed) {
          await signOut();
        }
      });
      removeDarkTheme();
    } catch (error) {
      throw error;
    }
  };

  return {
    collapsed,
    setCollapsed,
    isDark,
    toggleTheme,
    removeDarkTheme,
    handleLogout,
  };
}
