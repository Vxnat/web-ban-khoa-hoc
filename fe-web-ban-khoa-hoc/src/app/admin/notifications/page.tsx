"use client";

import { Button } from "@/components/ui/button";
import { Toaster } from "sonner";
import {
  Select,
  SelectItem,
  SelectTrigger,
  SelectValue,
  SelectContent,
} from "@/components/ui/select";
import { DatePickerInput } from "@/components/ui/date/DatePickerInput";
import { GlobalNotification } from "@/type/notification";
import Pagination from "@/components/ui/pagination";
import NotificationCard from "@/components/ui/admin/card/notification-card";
import { Input } from "@/components/ui/input";
import NotificationDialog from "@/components/ui/admin/dialog/notification-dialog";
import useAdminNotificationPage from "@/hooks/noti/userAdminNotificationPage";
import SkeletonNotificationCard from "@/components/ui/skeleton/admin/skeleton-notification-card";

export default function AdminNotificationsPage() {
  const {
    filters,
    form,
    errors,
    open,
    setOpen,
    notifications,
    isLoadingNotifications,
    editNoti,
    handleAddOrUpdateNoti,
    handleDeleteNoti,
    handleFiltersChange,
    handleFormChange,
    handleOpenDialog,
    page,
    handlePageChange,
  } = useAdminNotificationPage();

  return (
    <div className="p-4 space-y-4">
      <Toaster position="top-right" />
      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-2">
        <h1 className="text-xl font-semibold">🔔 Thông báo</h1>
        <Button onClick={() => handleOpenDialog()}>📢 Tạo thông báo</Button>
      </div>

      <span className="flex flex-wrap gap-4 items-center">
        <Input
          placeholder="🔍 Tìm theo tiêu đề hoặc nội dung..."
          value={filters.keyword}
          onChange={(e) => handleFiltersChange("keyword", e.target.value)}
          className="w-full md:w-80"
        />

        <div className="flex flex-row items-center justify-between gap-4 w-full md:max-w-[300px]">
          <Select
            value={filters.role}
            onValueChange={(value) => handleFiltersChange("role", value)}
            defaultValue="all"
          >
            <SelectTrigger className="flex-1">
              <SelectValue placeholder="Vai trò" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Tất cả</SelectItem>
              <SelectItem value="student">Học sinh</SelectItem>
              <SelectItem value="instructor">Giảng viên</SelectItem>
              <SelectItem value="admin">Admin</SelectItem>
            </SelectContent>
          </Select>

          <Select
            value={filters.level}
            onValueChange={(value) => handleFiltersChange("level", value)}
            defaultValue="all"
          >
            <SelectTrigger className="flex-1">
              <SelectValue placeholder="Quan trọng" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Thông báo</SelectItem>
              <SelectItem value="important">Quan trọng</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="flex flex-col md:flex-row md:items-center gap-4 w-full md:max-w-[200px]">
          <DatePickerInput
            value={filters.startDate}
            onChange={(e) => handleFiltersChange("startDate", e)}
            placeholder="Ngày bắt đầu"
          />

          <DatePickerInput
            value={filters.endDate}
            onChange={(e) => handleFiltersChange("endDate", e)}
            placeholder="Ngày kết thúc"
          />
        </div>
      </span>

      <div className="space-y-4">
        {!isLoadingNotifications && notifications?.data.length === 0 ? (
          <p className="text-sm text-muted-foreground text-center">
            Danh sách trống
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {isLoadingNotifications
              ? Array.from({ length: 3 }).map((_, i) => (
                  <SkeletonNotificationCard key={i} />
                ))
              : notifications?.data?.map((n: GlobalNotification) => (
                  <NotificationCard
                    key={n.id}
                    n={n}
                    handleOpenDialog={handleOpenDialog}
                    handleDelete={handleDeleteNoti}
                  />
                ))}
          </div>
        )}
      </div>

      <Pagination
        currentPage={page}
        totalPages={notifications?.totalPages || 1}
        onClick={handlePageChange}
      />

      {/* Dialog thêm / sửa */}
      <NotificationDialog
        open={open}
        setOpen={setOpen}
        form={form}
        errors={errors}
        handleFormChange={handleFormChange}
        handleSubmit={handleAddOrUpdateNoti}
        editNoti={editNoti}
      />
    </div>
  );
}
