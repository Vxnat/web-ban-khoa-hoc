import { BookOpen, LucideIcon, Users } from "lucide-react";
import { useState } from "react";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { getRevenuesByYear } from "@/lib/api/paymentApi";
import { RevenuesByYearResponse } from "@/type/payment";
import { getRegistrationByYear, getUserRate } from "@/lib/api/userApi";
import { RegistrationsByYearResponse, UserRateResponse } from "@/type/user";
import { getMyDashboard } from "@/lib/api/adminApi";
import { AdminDashboardResponse } from "@/type/admin";

export default function useAdminDashboard() {
  const [filters, setFilters] = useState<{
    tab: string;
    year: number;
  }>({
    tab: "revenue",
    year: new Date().getFullYear(),
  });

  const roleColors = ["#3b82f6", "#f59e0b", "#4ade80"];
  const iconMap: Record<string, LucideIcon> = {
    "Người dùng": Users,
    "Khóa học": BookOpen,
  };

  const handleFilterChange = (key: string, value: any) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const { data: adminDashboard, isLoading: isLoadingAdminDashboard } =
    useQuery<AdminDashboardResponse>({
      queryKey: ["admin-dashboard"],
      queryFn: getMyDashboard,
      placeholderData: keepPreviousData,
    });

  const { data: revenuesByYear, isLoading: isLoadingRevenuesByYear } =
    useQuery<RevenuesByYearResponse>({
      queryKey: ["admin-revenues-by-year", filters],
      queryFn: () =>
        getRevenuesByYear({
          year: filters.year,
        }),
      placeholderData: keepPreviousData,
    });

  const fullRevenuesByYear = Array.from({ length: 12 }).map((_, i) => ({
    month: i + 1,
    total_revenues:
      revenuesByYear?.data.find((item: any) => item.month === i + 1)
        ?.total_revenues || 0,
  }));

  const { data: registrationsByYear, isLoading: isLoadingRegistrationsByYear } =
    useQuery<RegistrationsByYearResponse>({
      queryKey: ["admin-registrations-by-year", filters],
      queryFn: () =>
        getRegistrationByYear({
          year: filters.year,
        }),
      placeholderData: keepPreviousData,
    });

  const fullRegistrationsByYear = Array.from({ length: 12 }).map((_, i) => ({
    month: i + 1,
    total_registrations:
      registrationsByYear?.data.find((item: any) => item.month === i + 1)
        ?.total_registrations || 0,
  }));

  const { data: userRate, isLoading: isLoadingUserRate } =
    useQuery<UserRateResponse>({
      queryKey: ["admin-user-rate", filters],
      queryFn: getUserRate,
      placeholderData: keepPreviousData,
    });

  function GetIconByLabel(label: string) {
    const Icon = iconMap[label];
    return Icon ? <Icon className="w-5 h-5 text-muted-foreground" /> : null;
  }

  return {
    filters,
    handleFilterChange,
    adminDashboard,
    isLoadingAdminDashboard,
    revenuesByYear,
    isLoadingRevenuesByYear,
    fullRevenuesByYear,
    registrationsByYear,
    isLoadingRegistrationsByYear,
    fullRegistrationsByYear,
    userRate,
    isLoadingUserRate,
    roleColors,
    GetIconByLabel,
  };
}
