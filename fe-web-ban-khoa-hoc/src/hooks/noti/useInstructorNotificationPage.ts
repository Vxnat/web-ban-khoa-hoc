import usePagination from "@/hooks/pagination/usePagination";
import { getGlobalNotificationsPagination } from "@/lib/api/globalNotificationApi";
import { getMyNoificationPagination } from "@/lib/api/userNotificationApi";
import {
  GlobalNotificationPaginationResponse,
  PersonalNotificationPaginationResponse,
} from "@/type/notification";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useState } from "react";

export default function useInstructorNotificationPage() {
  const { page, handlePageChange } = usePagination();
  const [filters, setFilters] = useState({
    level: "all",
    role: "general",
  });

  const handleFiltersChange = (key: string, value: string) => {
    setFilters({
      ...filters,
      [key]: value,
    });
    handlePageChange(1);
  };

  const { data: globalNotifications, isLoading: isLoadingGlobalNotifications } =
    useQuery<GlobalNotificationPaginationResponse>({
      queryKey: ["global-notifications", page, filters.level],
      queryFn: () =>
        getGlobalNotificationsPagination({
          limit: 6,
          page,
          level: filters.level,
        }),
      placeholderData: keepPreviousData,
      enabled: filters.role === "general",
    });

  const { data: myNotifications, isLoading: isLoadingMyNotifications } =
    useQuery<PersonalNotificationPaginationResponse>({
      queryKey: ["my-notifications", page, filters.level],
      queryFn: () =>
        getMyNoificationPagination({
          limit: 6,
          page,
          level: filters.level,
        }),
      placeholderData: keepPreviousData,
      enabled: filters.role === "personal",
    });

  const isLoadingNotifications =
    filters.role === "general"
      ? isLoadingGlobalNotifications
      : isLoadingMyNotifications;
  const notifications =
    filters.role === "general"
      ? globalNotifications?.data
      : myNotifications?.data;
  const totalPages =
    filters.role === "general"
      ? globalNotifications?.totalPages
      : myNotifications?.totalPages;

  return {
    page,
    handlePageChange,
    filters,
    handleFiltersChange,
    notifications,
    totalPages,
    isLoadingNotifications,
  };
}
