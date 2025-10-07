"use client";

import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { format } from "date-fns";
import { Lock, Unlock } from "lucide-react";
import { Toaster } from "sonner";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import React from "react";
import UserStatus from "@/constants/user-status";
import Roles from "@/constants/role";
import { User } from "@/type/user";
import getUserRoleColor from "@/utils/UserRoleColor";
import Pagination from "@/components/ui/pagination";
import { UserRoleDialog } from "@/components/ui/admin/dialog/user-role-dialog";
import UserCard from "@/components/ui/admin/card/user-card";
import useAllUserPage from "@/hooks/user/useAllUserPage";
import SkeletonTable from "@/components/ui/skeleton/instructor/skeleton-table";
import SkeletonUserCard from "@/components/ui/skeleton/admin/skeleton-user-card";

export default function AllUsersPage() {
  const {
    filters,
    handleFiltersChange,
    users,
    isLoadingUsers,
    selectedUser,
    setSelectedUser,
    handleToggleUserStatus,
    handleChangeUserRole,
    isPendingToggle,
    page,
    handlePageChange,
  } = useAllUserPage();

  return (
    <div className="p-4 space-y-4">
      <Toaster position="top-right" />
      <Card>
        <CardHeader>
          <CardTitle>🙍🏻‍♂️ Quản lý người dùng</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <Tabs
              value={filters.status}
              onValueChange={(value) => handleFiltersChange("status", value)}
              className="w-full"
              defaultValue="all"
            >
              <TabsList className="flex flex-wrap gap-2">
                <TabsTrigger value="all">Tất cả</TabsTrigger>
                {UserStatus.map((status) => (
                  <TabsTrigger key={status.value} value={status.value}>
                    {status.label}
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>
          </div>
          <div
            className={`flex flex-col md:flex-row md:items-center gap-4 ${
              isLoadingUsers && "hidden"
            }`}
          >
            <Select
              value={filters.role}
              onValueChange={(val) => handleFiltersChange("role", val)}
            >
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="Vai trò" />
              </SelectTrigger>
              <SelectContent>
                {Roles.map((r) => (
                  <SelectItem key={r.value} value={r.value}>
                    {r.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Input
              placeholder="Tìm tên hoặc email"
              value={filters.keyword}
              onChange={(e) => handleFiltersChange("keyword", e.target.value)}
              className="w-64"
            />
          </div>

          {isLoadingUsers ? (
            <span>
              <SkeletonTable />
              <SkeletonUserCard />
            </span>
          ) : (
            <React.Fragment>
              <Table className="hidden md:table">
                <TableHeader>
                  <TableRow>
                    <TableHead>Tên</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Vai trò</TableHead>
                    <TableHead>Ngày tạo</TableHead>
                    <TableHead>Trạng thái</TableHead>
                    <TableHead className="text-center">Hành động</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {users?.data.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={6} className="text-center">
                        Không tìm thấy
                      </TableCell>
                    </TableRow>
                  ) : (
                    users?.data?.map((user: any) => (
                      <TableRow key={user.id}>
                        <TableCell>{user.name}</TableCell>
                        <TableCell>{user.email}</TableCell>
                        <TableCell>
                          <span
                            className={`inline-block text-xs px-2 py-1 rounded-full font-medium ${getUserRoleColor(
                              user.role
                            )}`}
                          >
                            {
                              Roles.find((r: any) => r.value === user.role)
                                ?.label
                            }
                          </span>
                        </TableCell>
                        <TableCell>
                          {format(new Date(user.created_at), "dd/MM/yyyy")}
                        </TableCell>
                        <TableCell>
                          {user.status === "active" ? (
                            <span className="text-green-500">
                              Đang hoạt động
                            </span>
                          ) : (
                            <span className="text-red-500">Đã bị khóa</span>
                          )}
                        </TableCell>
                        <TableCell className="text-center">
                          {user.role !== "admin" && (
                            <>
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => setSelectedUser(user)}
                              >
                                Chuyển vai trò
                              </Button>

                              <Button
                                size="sm"
                                variant="ghost"
                                onClick={() =>
                                  handleToggleUserStatus({
                                    id: user.id,
                                    status: user.status,
                                  })
                                }
                                title={
                                  user.status === "blocked"
                                    ? "Mở khoá tài khoản"
                                    : "Khoá tài khoản"
                                }
                                disabled={isPendingToggle}
                              >
                                {user.status === "blocked" ? (
                                  <Unlock className="w-4 h-4 text-green-500" />
                                ) : (
                                  <Lock className="w-4 h-4 text-red-500" />
                                )}
                              </Button>
                            </>
                          )}
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
              {
                <div className="flex flex-col gap-4 md:hidden">
                  {users?.data?.map((user: User) => (
                    <UserCard
                      key={user.id}
                      user={user}
                      setSelectedUser={setSelectedUser}
                      handleToggleUserStatus={handleToggleUserStatus}
                      isPendingToggle={isPendingToggle}
                    />
                  ))}
                </div>
              }
            </React.Fragment>
          )}

          <Pagination
            currentPage={page}
            totalPages={users?.totalPages || 1}
            onClick={handlePageChange}
          />
        </CardContent>
      </Card>

      <UserRoleDialog
        selectedUser={selectedUser}
        setSelectedUser={setSelectedUser}
        handleChangeUserRole={handleChangeUserRole}
      />
    </div>
  );
}
