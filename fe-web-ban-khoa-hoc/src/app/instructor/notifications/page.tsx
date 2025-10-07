"use client";

import NotificationCard from "@/components/ui/instructor/card/notification-card";
import Pagination from "@/components/ui/pagination";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import SkeletonNotificationCard from "@/components/ui/skeleton/instructor/skeleton-notification-card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import useInstructorNotificationPage from "@/hooks/noti/useInstructorNotificationPage";
import React from "react";

export default function NotificationsPage() {
  const {
    page,
    handlePageChange,
    filters,
    handleFiltersChange,
    notifications,
    totalPages,
    isLoadingNotifications,
  } = useInstructorNotificationPage();

  return (
    <div className="p-4 space-y-6">
      <h1 className="text-xl font-semibold flex items-center gap-2">
        🔔 Thông báo
      </h1>

      <Tabs value={filters.role} defaultValue="personal">
        <TabsList className="mb-0">
          {[
            { label: "Chung", value: "general" },
            { label: "Riêng", value: "personal" },
          ].map((tab) => (
            <TabsTrigger
              key={tab.value}
              value={tab.value}
              onClick={() => handleFiltersChange("role", tab.value)}
            >
              {tab.label}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>

      <React.Fragment>
        <Select
          value={filters.level}
          onValueChange={(val) => handleFiltersChange("level", val)}
        >
          <SelectTrigger
            className={`w-40 ${isLoadingNotifications && "hidden"}`}
          >
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Tất cả</SelectItem>
            <SelectItem value="important">Quan trọng</SelectItem>
          </SelectContent>
        </Select>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {isLoadingNotifications
            ? Array.from({ length: 3 }).map((_, i) => (
                <SkeletonNotificationCard key={i} />
              ))
            : notifications?.map((n: any) => (
                <NotificationCard key={n.id} n={n} />
              ))}
        </div>
      </React.Fragment>

      <Pagination
        currentPage={page}
        totalPages={totalPages || 1}
        onClick={handlePageChange}
      />
    </div>
  );
}
