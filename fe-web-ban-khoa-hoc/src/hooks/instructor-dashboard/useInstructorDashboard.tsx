import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { getMyDashboard } from "@/lib/api/instructorApi";
import { BookOpen, DollarSign, LucideIcon, Star, Users } from "lucide-react";
import { getMyRevenuesByYear } from "@/lib/api/paymentApi";
import { InstructorDashboardResponse } from "@/type/instructor";
import { RevenuesByYearResponse } from "@/type/payment";
import { useState } from "react";

export default function useInstructorDashboard() {
  const [year, setYear] = useState(new Date().getFullYear());
  const iconMap: Record<string, LucideIcon> = {
    "Khóa học": BookOpen,
    "Học viên": Users,
    "Doanh thu": DollarSign,
    "Đánh giá TB": Star,
  };
  const { data: instructorDashboard, isLoading: isLoadingInstructorDashboard } =
    useQuery<InstructorDashboardResponse>({
      queryKey: ["instructor-dashboard"],
      queryFn: () => getMyDashboard(),
      placeholderData: keepPreviousData,
    });

  function GetIconByLabel(label: string) {
    const Icon = iconMap[label];
    return Icon ? <Icon className="w-5 h-5 text-muted-foreground" /> : null;
  }

  const { data: revenuesByYear, isLoading: isLoadingRevenuesByYear } =
    useQuery<RevenuesByYearResponse>({
      queryKey: ["revenues-by-year", year],
      queryFn: () =>
        getMyRevenuesByYear({
          year,
        }),
    });

  const fullRevenuesByYear = Array.from({ length: 12 }).map((_, i) => ({
    month: i + 1,
    total_revenues:
      revenuesByYear?.data.find((item: any) => item.month === i + 1)
        ?.total_revenues || 0,
  }));

  return {
    year,
    setYear,
    instructorDashboard,
    isLoadingInstructorDashboard,
    GetIconByLabel,
    revenuesByYear,
    isLoadingRevenuesByYear,
    fullRevenuesByYear,
  };
}
