"use client";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Toaster } from "sonner";
import { CourseSelect } from "@/components/ui/instructor/course-select/course-select";
import { DiscountCodeCard } from "@/components/ui/instructor/card/discount-code-card";
import Pagination from "@/components/ui/pagination";
import { DiscountCode } from "@/type/discount-code";
import { DiscountCodeDialog } from "@/components/ui/instructor/dialog/discount-code-dialog";
import useDiscountCodePage from "@/hooks/discount-code/useDiscountCodePage";
import SkeletonDiscountCodeCard from "@/components/ui/skeleton/instructor/skeleton-discount-code-card";

export default function DiscountCodesPage() {
  const {
    isLoadingDiscountCodes,
    discountCodes,
    form,
    setForm,
    open,
    setOpen,
    errors,
    selectedCourseId,
    setSelectedCourseId,
    keyword,
    setKeyword,
    page,
    handlePageChange,
    handleAddOrUpdate,
    handleDelete,
    toggleStatus,
    editingCode,
    openCodeForm,
  } = useDiscountCodePage();

  return (
    <div className="p-4 space-y-6">
      <Toaster position="top-right" />
      <div className="space-y-4">
        <h1 className="text-xl font-semibold">🔖 Quản lý Mã Giảm Giá</h1>
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
          <span className="flex flex-col md:flex-row  md:items-center gap-2">
            <CourseSelect
              value={selectedCourseId}
              onCourseSelect={(id: number) => {
                setSelectedCourseId(id);
                handlePageChange(1);
              }}
            />
            <Input
              type="search"
              placeholder="Tìm mã giảm giá ..."
              value={keyword}
              onChange={(e) => {
                setKeyword(e.target.value);
                handlePageChange(1);
              }}
              className={`max-w-xs ${!selectedCourseId && "hidden"}`}
            />
          </span>
          <Button
            onClick={() => {
              openCodeForm();
            }}
          >
            🏷️ Thêm mã giảm giá
          </Button>
        </div>
      </div>

      {selectedCourseId && discountCodes?.data.length === 0 ? (
        <div className="text-muted-foreground text-sm text-center">
          Danh sách trống
        </div>
      ) : (
        selectedCourseId && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {isLoadingDiscountCodes
              ? Array.from({ length: 3 }).map((_, i) => (
                  <SkeletonDiscountCodeCard key={i} />
                ))
              : discountCodes?.data.map((dc: DiscountCode) => (
                  <DiscountCodeCard
                    key={dc.id}
                    dc={dc}
                    toggleStatus={toggleStatus}
                    deleteCode={handleDelete}
                    openCodeForm={openCodeForm}
                  />
                ))}
          </div>
        )
      )}

      <Pagination
        currentPage={page}
        totalPages={discountCodes?.totalPages || 1}
        onClick={handlePageChange}
      />

      {/* Discount Code Dialog */}
      <DiscountCodeDialog
        open={open}
        setOpen={setOpen}
        form={form}
        setForm={setForm}
        errors={errors}
        editingCode={editingCode}
        handleAction={handleAddOrUpdate}
      />
    </div>
  );
}
