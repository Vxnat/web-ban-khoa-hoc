import { toast } from "sonner";
import useCategoryTree from "@/hooks/category/useCategoryTree";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Category } from "@/type/category";
import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  createCategory,
  deleteCategory,
  updateCategory,
} from "@/lib/api/categoryApi";
import {
  handleCreateCategoryValidation,
  handleUpdateCategoryValidation,
} from "@/validation/categoryValidation";
import { cleanFormData } from "@/utils/FormData";
import { showConfirm } from "@/utils/Notification";
import CategoryCard from "@/components/ui/admin/card/category-card";

export default function useAllCategoryPage() {
  const queryClient = useQueryClient();
  const [form, setForm] = useState<{
    name: string;
    parent_id: number | null;
    edit_id: number | null;
  }>({
    name: "",
    parent_id: null,
    edit_id: null,
  });
  const [openDialog, setOpenDialog] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const { menu, isLoading: isLoadingMenu } = useCategoryTree();

  const handleOpenDialog = ({
    editId,
    editName,
    parentId,
  }: {
    editId?: number;
    editName?: string;
    parentId?: number;
  }) => {
    clearForm();
    setOpenDialog(true);

    // Edit danh mục
    if (editId && editName) {
      handleFormChange("edit_id", editId);
      handleFormChange("name", editName);
    }

    // Thêm danh mục con
    if (parentId) {
      handleFormChange("parent_id", parentId);
    }
  };

  // Thêm danh mục
  const { mutate: createCategoryMutation, isPending: isCreatePending } =
    useMutation({
      mutationFn: (data: any) => createCategory(data),
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: ["category-tree"],
        });
        toast.success("Thêm danh mục thành công!");
      },
    });

  // Cập nhật danh mục
  const { mutate: updateCategoryMutation, isPending: isUpdatePending } =
    useMutation({
      mutationFn: ({ id, data }: { id: number; data: any }) =>
        updateCategory(id, data),
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: ["category-tree"],
        });
        toast.success("Cập nhật danh mục thành công!");
      },
    });

  const deleteCategoryMutation = useMutation({
    mutationFn: (id: number) => deleteCategory(id),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["category-tree"],
      });
      toast.success("Xoá danh mục thành công!");
    },
  });

  const handleAddOrUpdate = async () => {
    setErrors({});
    let dataToSend: any = {};
    try {
      if (form.edit_id && form.name) {
        dataToSend = cleanFormData(form);
        await handleUpdateCategoryValidation(dataToSend);
        updateCategoryMutation({ id: form.edit_id, data: dataToSend });
      } else {
        dataToSend = cleanFormData(form);
        await handleCreateCategoryValidation(dataToSend);
        createCategoryMutation(dataToSend);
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
    }
  };

  const handleDeleteCategory = (id: number) => {
    showConfirm({
      title: "Xóa danh mục",
      message: "Bạn có chắc chắn không ?",
    }).then((result) => {
      if (result.isConfirmed) {
        deleteCategoryMutation.mutate(id);
      }
    });
  };

  const handleFormChange = (key: string, value: any) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  // Render Category
  const renderMenu = (cats: Category[]) => (
    <Accordion type="multiple" className="w-full">
      {cats.map((cat: any) => (
        <AccordionItem key={cat.id} value={String(cat.id)}>
          <AccordionTrigger className="flex justify-between">
            <div className="flex items-center gap-2">📁 {cat.name}</div>
          </AccordionTrigger>
          <AccordionContent>
            <div className="pl-4 space-y-2">
              <CategoryCard
                key={cat.id}
                cat={cat}
                handleOpenDialog={handleOpenDialog}
                handleDeleteCategory={handleDeleteCategory}
              />
              {cat.children &&
                cat.children.length > 0 &&
                renderMenu(cat.children)}
            </div>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );

  // Clear form
  const clearForm = () => {
    setErrors({});
    setForm({
      name: "",
      parent_id: null,
      edit_id: null,
    });
  };

  return {
    form,
    handleFormChange,
    openDialog,
    setOpenDialog,
    errors,
    isLoadingMenu,
    menu,
    renderMenu,
    isCreatePending,
    isUpdatePending,
    handleOpenDialog,
    handleAddOrUpdate,
  };
}
