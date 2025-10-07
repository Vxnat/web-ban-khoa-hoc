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
  createGlobalNoti,
  deleteGlobalNoti,
  getGlobalNotificationsByAdmin,
  updateGlobalNoti,
} from "@/lib/api/globalNotificationApi";
import {
  GlobalNotification,
  GlobalNotificationPaginationResponse,
} from "@/type/notification";
import { cleanFormData, getChangedFields } from "@/utils/FormData";
import {
  handleCreateNotificationValidation,
  handleUpdateNotificationValidation,
} from "@/validation/notificationValidation";
import { showConfirm } from "@/utils/Notification";
import useKeywordDebounce from "../keyword-debounce/useKeywordDebounce";

export default function useAdminNotificationPage() {
  const queryClient = useQueryClient();
  const { page, handlePageChange } = usePagination();
  const [filters, setFilters] = useState<{
    keyword: string;
    role: string;
    level: string;
    startDate: Date | null;
    endDate: Date | null;
  }>({
    keyword: "",
    role: "all",
    level: "all",
    startDate: null,
    endDate: null,
  });
  const [form, setForm] = useState<{
    title: string;
    content: string;
    target_role: string;
    is_important: boolean;
  }>({
    title: "",
    content: "",
    target_role: "all",
    is_important: false,
  });
  const [open, setOpen] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [editNoti, setEditNoti] = useState<GlobalNotification | null>(null);

  const keywordDebounced = useKeywordDebounce(filters.keyword);

  const { data: notifications, isLoading: isLoadingNotifications } =
    useQuery<GlobalNotificationPaginationResponse>({
      queryKey: [
        "global-notifications-admin",
        page,
        filters.role,
        filters.level,
        keywordDebounced,
        filters.startDate,
        filters.endDate,
      ],
      queryFn: () =>
        getGlobalNotificationsByAdmin({
          limit: 10,
          page,
          role: filters.role,
          level: filters.level,
          keyword: keywordDebounced,
          startDate: filters.startDate ? filters.startDate.toISOString() : "",
          endDate: filters.endDate ? filters.endDate.toISOString() : "",
        }),
      placeholderData: keepPreviousData,
    });

  const createNotiMutation = useMutation({
    mutationFn: (data: any) => createGlobalNoti(data),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["global-notifications-admin"],
      });
      toast.success("Tạo thông báo thành công");
    },
  });

  const updateNotiMutation = useMutation({
    mutationFn: ({ id, data }: { id: number; data: any }) =>
      updateGlobalNoti(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["global-notifications-admin"],
      });
      toast.success("Cập nhật thông báo thành công");
    },
  });

  const deleteNotiMutation = useMutation({
    mutationFn: (id: number) => deleteGlobalNoti(id),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["global-notifications-admin"],
      });
      toast.success("Xóa thông báo thành công");
    },
  });

  const handleAddOrUpdateNoti = async () => {
    setErrors({});
    let dataToSend: any = {};

    try {
      if (editNoti) {
        dataToSend = getChangedFields(form, editNoti);
        if (Object.keys(dataToSend).length === 0) {
          return;
        }
        await handleUpdateNotificationValidation(dataToSend);
        updateNotiMutation.mutate({ id: editNoti.id, data: dataToSend });
      } else {
        // Create notification
        dataToSend = cleanFormData(form);
        await handleCreateNotificationValidation(dataToSend);
        createNotiMutation.mutate(dataToSend);
      }
      setOpen(false);
      handlePageChange(1);
    } catch (err: any) {
      if (err.name === "ZodError") {
        const fieldErrors = err.issues.reduce((acc: any, e: any) => {
          acc[e.path[0]] = e.message;
          return acc;
        }, {});
        setErrors(fieldErrors);
      }
    }
  };

  const handleDeleteNoti = (id: number) => {
    showConfirm({
      title: "Xóa thông báo",
      message: "Bạn có chắc chắn muốn xóa thông báo này?",
    }).then((result) => {
      if (result.isConfirmed) {
        deleteNotiMutation.mutate(id);
      }
    });
  };

  const handleFiltersChange = (key: string, value: any) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
    handlePageChange(1);
  };

  const handleFormChange = (key: string, value: any) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleOpenDialog = (notification?: GlobalNotification) => {
    setOpen(true);
    if (notification) {
      setEditNoti(notification);
      setForm({
        title: notification.title,
        content: notification.content,
        target_role: notification.target_role,
        is_important: notification.is_important,
      });
    } else {
      setEditNoti(null);
      clearForm();
    }
  };

  const clearForm = () => {
    setForm({
      title: "",
      content: "",
      target_role: "all",
      is_important: false,
    });
  };

  return {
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
  };
}
