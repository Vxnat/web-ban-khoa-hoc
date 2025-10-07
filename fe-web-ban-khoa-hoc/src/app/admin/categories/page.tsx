"use client";

import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Toaster } from "sonner";
import CategoryDialog from "@/components/ui/admin/dialog/category-dialog";
import useAllCategoryPage from "@/hooks/category/useAllCategoryPage";
import SkeletonCategories from "@/components/ui/skeleton/admin/skeleton-category-card";

export default function CategoryPage() {
  const {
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
  } = useAllCategoryPage();

  return (
    <div className="p-4 space-y-4">
      <Toaster position="top-right" />

      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">
        <h1 className="text-xl font-semibold">🗃️ Quản lý Danh mục</h1>
        <Button onClick={() => handleOpenDialog({})}>🗂️ Thêm danh mục</Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Danh sách danh mục</CardTitle>
        </CardHeader>
        <CardContent>
          {isLoadingMenu ? (
            <SkeletonCategories />
          ) : (
            menu && renderMenu(menu.data)
          )}
        </CardContent>
      </Card>

      <CategoryDialog
        openDialog={openDialog}
        setOpenDialog={setOpenDialog}
        form={form}
        errors={errors}
        loading={isCreatePending || isUpdatePending}
        handleFormChange={handleFormChange}
        handleAddOrUpdate={handleAddOrUpdate}
      />
    </div>
  );
}
