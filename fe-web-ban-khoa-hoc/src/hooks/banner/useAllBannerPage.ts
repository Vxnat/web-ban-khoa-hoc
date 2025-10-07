import { arrayMove } from "@dnd-kit/sortable";
import { toast } from "sonner";
import { useEffect, useState } from "react";
import { Banner, BannersResponse } from "@/type/banner";
import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import {
  createBanner,
  deleteBanner,
  getAllBanners,
  updateBanner,
  updateOrderBanners,
} from "@/lib/api/bannerApi";
import { cleanFormData, getChangedFields } from "@/utils/FormData";
import {
  handleCreateBannerValidation,
  handleUpdateBannerValidation,
} from "@/validation/bannerValidation";
import { uploadToCloudinary } from "@/lib/cloudinary/cloudinary";
import { showConfirm } from "@/utils/Notification";

export default function useAllBannerPage() {
  const queryClient = useQueryClient();
  const [form, setForm] = useState<{
    title: string;
    image_url: string | File;
    link_url: string | null;
    is_active: boolean;
  }>({
    title: "",
    image_url: "",
    link_url: null,
    is_active: true,
  });
  const [banners, setBanners] = useState<Banner[]>([]);
  const [editingBanner, setEditingBanner] = useState<Banner | null>(null);
  const [bannerSort, setBannerSort] = useState(false);
  const [openDialog, setOpenDialog] = useState(false);
  const [image, setImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const { data: dataBanners, isLoading: isLoadingBanners } =
    useQuery<BannersResponse>({
      queryKey: ["banners"],
      queryFn: getAllBanners,
      placeholderData: keepPreviousData,
    });

  useEffect(() => {
    if (dataBanners) {
      setBanners(dataBanners.data);
    }
  }, [dataBanners]);

  const {
    mutate: updateOrderBannersMutation,
    isPending: isUpdateOrderPending,
  } = useMutation({
    mutationFn: (data: any) => updateOrderBanners(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["banners"] });
      toast.success("Cập nhật thứ tự banner thành công!");
    },
  });

  const createBannerMutation = useMutation({
    mutationFn: (data: any) => createBanner(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["banners"] });
      toast.success("Thêm banner thành công!");
    },
  });

  const updateBannerMutation = useMutation({
    mutationFn: ({ id, data }: { id: number; data: any }) =>
      updateBanner(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["banners"] });
      toast.success("Cập nhật banner thành công!");
    },
  });

  const toggleStatusMutation = useMutation({
    mutationFn: ({ id, is_active }: { id: number; is_active: boolean }) => {
      return updateBanner(id, { is_active });
    },
    onMutate: (variables) => {
      queryClient.setQueryData(["banners"], (old: any) => {
        return {
          ...old,
          data: old.data.map((b: any) =>
            b.id === variables.id ? { ...b, is_active: variables.is_active } : b
          ),
        };
      });

      return { ...variables };
    },
    onError: (err, _var, context) => {
      if (!context) return;
      queryClient.setQueryData(["banners"], (old: any) => {
        return {
          ...old,
          data: old.data.map((b: any) =>
            b.id === context.id ? { ...b, is_active: !context.is_active } : b
          ),
        };
      });
    },

    onSuccess: (data, _var, context) => {
      if (!context) return;

      queryClient.setQueryData(["banners"], (old: any) => {
        return {
          ...old,
          data: old.data.map((b: any) =>
            b.id === context.id ? { ...b, is_active: context.is_active } : b
          ),
        };
      });
      toast.success("Cập nhật trạng thái banner thành công!");
    },
  });

  const deleteBannerMutation = useMutation({
    mutationFn: (id: number) => deleteBanner(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["banners"] });
      toast.success("Xóa banner thành công!");
    },
  });

  const handleAddOrEdit = async () => {
    setErrors({});
    setIsLoading(true);
    let dataToSend: any = {};
    try {
      if (editingBanner) {
        dataToSend = getChangedFields(form, editingBanner);
        if (Object.keys(dataToSend).length === 0) {
          return;
        }
        await handleUpdateBannerValidation(dataToSend);

        if (form.image_url instanceof File) {
          const data = await uploadToCloudinary(form.image_url);
          dataToSend.image_url = data?.url;
        }
        await updateBanner(editingBanner.id, dataToSend);

        updateBannerMutation.mutate({ id: editingBanner.id, data: dataToSend });
      } else {
        dataToSend = cleanFormData(form);
        await handleCreateBannerValidation(dataToSend);

        if (form.image_url instanceof File) {
          const data = await uploadToCloudinary(form.image_url);
          dataToSend.image_url = data?.url;
        }

        createBannerMutation.mutate(dataToSend);
      }
      setOpenDialog(false);
    } catch (err: any) {
      if (err.name === "ZodError") {
        const fieldErrors = err.issues.reduce((acc: any, e: any) => {
          acc[e.path[0]] = e.message;
          return acc;
        }, {});
        setErrors(fieldErrors);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleToggleStatus = (id: number, is_active: boolean) => {
    toggleStatusMutation.mutate({ id, is_active: !is_active });
  };

  const handleDelete = (id: number) => {
    showConfirm({
      title: "Xóa banner",
      message: "Bạn có chắc chắn không ?",
    }).then((result) => {
      if (result.isConfirmed) {
        deleteBannerMutation.mutate(id);
      }
    });
  };
  const handleFormChange = (e: any) => {
    const key = e.target.name;
    let value = e.target.value;
    const isFile = e.target.type === "file";
    if (isFile) {
      const file = e.target.files?.[0];
      if (file) {
        const url = URL.createObjectURL(file);
        setForm((prev: any) => ({ ...prev, [key]: file }));
        setImage(url);
      }
    } else {
      setForm((prev: any) => ({ ...prev, [key]: value }));
    }
  };

  const handleDragEnd = (e: any) => {
    const { active, over } = e;
    if (!over || active.id === over.id) return;

    const oldIndex = banners.findIndex((b: any) => b.id === active.id);
    const newIndex = banners.findIndex((b: any) => b.id === over.id);
    setBanners(arrayMove(banners, oldIndex, newIndex));
  };

  const handleSaveOrder = async () => {
    try {
      const changes: { id: string; order: number }[] = [];

      banners.forEach((b: any, index: number) => {
        const originalBanner = dataBanners?.data.find(
          (banner: any) => banner.id === b.id
        );

        if (!originalBanner) return;

        const newOrder = index + 1;

        if (originalBanner.order !== newOrder) {
          changes.push({ id: b.id, order: newOrder });
        }
      });

      if (changes.length === 0) return;

      updateOrderBannersMutation(changes);
    } catch (error) {
      throw error;
    } finally {
      setBannerSort(false);
    }
  };

  const handleOpenDialog = (banner?: any) => {
    if (banner) {
      setEditingBanner(banner);
      setForm(banner);
      setImage(banner.image_url);
    } else {
      setEditingBanner(null);
      clearForm();
    }
    setErrors({});
    setOpenDialog(true);
  };

  const clearForm = () => {
    setForm({
      title: "",
      image_url: "",
      link_url: null,
      is_active: true,
    });
    setImage(null);
  };

  return {
    form,
    setForm,
    image,
    errors,
    openDialog,
    setOpenDialog,
    editingBanner,
    banners,
    isLoadingBanners,
    bannerSort,
    setBannerSort,
    isUpdateOrderPending,
    isLoading,
    handleFormChange,
    handleOpenDialog,
    handleAddOrEdit,
    handleDelete,
    handleToggleStatus,
    handleDragEnd,
    handleSaveOrder,
  };
}
