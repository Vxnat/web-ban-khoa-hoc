"use client";

import { Button } from "@/components/ui/button";
import { DndContext, closestCenter } from "@dnd-kit/core";
import {
  SortableContext,
  horizontalListSortingStrategy,
} from "@dnd-kit/sortable";
import { Toaster } from "sonner";
import Spinner from "@/components/ui/spinner";
import BannerCard from "@/components/ui/admin/card/banner-card";
import BannerDialog from "@/components/ui/admin/dialog/banner-dialog";
import useAllBannerPage from "@/hooks/banner/useAllBannerPage";
import SkeletonBannerCard from "@/components/ui/skeleton/admin/skeleton-banner-card";

export default function AdminBannerPage() {
  const {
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
  } = useAllBannerPage();

  return (
    <div className="p-4 space-y-4">
      <Toaster position="top-right" />
      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-2">
        <h1 className="text-xl font-semibold">🖼️ Quản lý Banner</h1>
        <span className="flex flex-col md:flex-row md:items-center gap-2">
          <Button
            className={`${bannerSort && "hidden"}`}
            onClick={() => handleOpenDialog()}
          >
            🎴 Thêm banner
          </Button>
          <Button
            variant="outline"
            onClick={() => {
              bannerSort ? handleSaveOrder() : setBannerSort(true);
            }}
            className={`${isLoadingBanners && "hidden"}`}
            disabled={false}
          >
            {bannerSort ? (
              <>{isUpdateOrderPending && <Spinner />} 💾 Lưu</>
            ) : (
              "🔁 Bật sắp xếp banner"
            )}
          </Button>
        </span>
      </div>

      <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <SortableContext
          items={banners.map((b: any) => b.id)}
          strategy={horizontalListSortingStrategy}
        >
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {isLoadingBanners
              ? Array.from({ length: 4 }).map((_, i) => (
                  <SkeletonBannerCard key={i} />
                ))
              : banners.map((b: any) => (
                  <BannerCard
                    key={b.id}
                    banner={b}
                    onEdit={handleOpenDialog}
                    onDelete={handleDelete}
                    toggleStatus={handleToggleStatus}
                    disabled={!bannerSort}
                  />
                ))}
          </div>
        </SortableContext>
      </DndContext>

      {/* Dialog thêm/sửa */}
      <BannerDialog
        openDialog={openDialog}
        setOpenDialog={setOpenDialog}
        form={form}
        setForm={setForm}
        handleFormChange={handleFormChange}
        image={image}
        errors={errors}
        editingBanner={editingBanner}
        handleAction={handleAddOrEdit}
        isLoading={isLoading}
      />
    </div>
  );
}
