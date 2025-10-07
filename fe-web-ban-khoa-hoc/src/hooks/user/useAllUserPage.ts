import { toast } from "sonner";

import { useState } from "react";
import usePagination from "@/hooks/pagination/usePagination";
import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import {
  getAllUsers,
  updateUserRole,
  updateUserStatus,
} from "@/lib/api/userApi";
import { User, UsersResponse } from "@/type/user";
import { showConfirm } from "@/utils/Notification";
import useKeywordDebounce from "../keyword-debounce/useKeywordDebounce";

export default function useAllUserPage() {
  const queryClient = useQueryClient();
  const { page, handlePageChange } = usePagination();
  const [filters, setFilters] = useState<{
    keyword: string;
    status: string;
    role: string;
  }>({
    keyword: "",
    status: "all",
    role: "all",
  });
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const keywordDebounced = useKeywordDebounce(filters.keyword);

  const handleFiltersChange = (key: string, value: string) => {
    setFilters({
      ...filters,
      [key]: value,
    });
    handlePageChange(1);
  };

  const { data: users, isLoading: isLoadingUsers } = useQuery<UsersResponse>({
    queryKey: ["users", filters.role, filters.status, keywordDebounced, page],
    queryFn: () =>
      getAllUsers({
        keyword: keywordDebounced,
        status: filters.status,
        role: filters.role,
        page,
        limit: 6,
      }),
    placeholderData: keepPreviousData,
  });

  const { mutate: toggleUserStatusMutation, isPending: isPendingToggle } =
    useMutation({
      mutationFn: ({ id, status }: { id: number; status: string }) =>
        updateUserStatus({ id, status }),
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["users"] });
        toast.success("Thay đổi trạng thái người dùng thành công!");
      },
    });

  const changeUserRoleMutation = useMutation({
    mutationFn: ({ id, role }: { id: number; role: string }) =>
      updateUserRole({ id, role }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
      toast.success("Thay đổi vai trò người dùng thành công!");
    },
  });

  const handleToggleUserStatus = ({
    id,
    status,
  }: {
    id: number;
    status: string;
  }) => {
    showConfirm({
      title: `${status === "active" ? "Khóa" : "Mở khóa"} người dùng`,
      message: "Bạn có chắc chắn không ?",
    }).then((result) => {
      if (result.isConfirmed) {
        toggleUserStatusMutation({
          id,
          status: status === "active" ? "blocked" : "active",
        });
      }
    });
  };

  const handleChangeUserRole = ({ id, role }: { id: number; role: string }) => {
    if (selectedUser?.role === role) return;
    showConfirm({
      title: `Thay đổi vai trò người dùng`,
      message: "Bạn có chắc chắn không ?",
    }).then((result) => {
      if (result.isConfirmed) {
        changeUserRoleMutation.mutate({ id, role });
      }
    });
  };

  return {
    filters,
    handleFiltersChange,
    users,
    isLoadingUsers,
    selectedUser,
    isPendingToggle,
    page,
    handlePageChange,
    setSelectedUser,
    handleToggleUserStatus,
    handleChangeUserRole,
  };
}
