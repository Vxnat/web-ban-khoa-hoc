import { useState } from "react";
import usePagination from "@/hooks/pagination/usePagination";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { getMyDiscountCodes } from "@/lib/api/discountCodeApi";
import { debounce } from "lodash";
import { DiscountCodeForm, DiscountCodeResponse } from "@/type/discount-code";
import { cleanFormData, getChangedFields } from "@/utils/FormData";
import {
  handleCreateDiscountValidation,
  handleUpdateDiscountValidation,
} from "@/validation/discountCodeValidation";
import { showConfirm } from "@/utils/Notification";
import useDiscountCode from "./useDiscountCode";
import useKeywordDebounce from "../keyword-debounce/useKeywordDebounce";

export default function useDiscountCodePage() {
  const { page, handlePageChange } = usePagination();
  const [selectedCourseId, setSelectedCourseId] = useState<number | null>(null);
  const [editingCode, setEditingCode] = useState<DiscountCodeForm | null>(null);
  const [keyword, setKeyword] = useState<string>("");
  const keywordDebounced = useKeywordDebounce(keyword);
  const [form, setForm] = useState<DiscountCodeForm>({
    id: null,
    code: "",
    value: 5000,
    max_usage: null,
    expired_at: null,
    is_active: false,
    course_id: null,
  });

  const [open, setOpen] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const { data: discountCodes, isLoading: isLoadingDiscountCodes } =
    useQuery<DiscountCodeResponse>({
      queryKey: ["my-discount-codes", page, keywordDebounced, selectedCourseId],
      queryFn: () =>
        getMyDiscountCodes({
          limit: 6,
          page,
          keyword: keywordDebounced,
          courseId: selectedCourseId ?? 0,
        }),
      enabled: !!selectedCourseId,
      placeholderData: keepPreviousData,
    });

  const {
    createDiscountCodeMutation,
    updateDiscountCodeMutation,
    deleteDiscountCodeMutation,
    toggleStatusMutation,
  } = useDiscountCode({
    page,
    keywordDebounced,
    selectedCourseId,
  });

  // Debounce toggle status
  const toggleStatus = debounce(
    (id: number, is_active: boolean) => {
      toggleStatusMutation.mutate({ id, is_active });
    },
    5000,
    { leading: true, trailing: false }
  );

  // Thêm hoặc sửa mã giảm giá
  const handleAddOrUpdate = async () => {
    setErrors({});
    let dataToSend: any = {};

    try {
      if (editingCode && editingCode.id) {
        const changes = getChangedFields(form, editingCode);
        dataToSend = changes;
        if (Object.keys(dataToSend).length === 0) {
          return; // Không có gì thay đổi
        }
        await handleUpdateDiscountValidation(dataToSend);
        updateDiscountCodeMutation.mutate({
          id: editingCode.id,
          data: dataToSend,
        });
      } else {
        dataToSend = cleanFormData({
          ...form,
          value: Number(form.value),
        });

        await handleCreateDiscountValidation(dataToSend);

        createDiscountCodeMutation.mutate(dataToSend);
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

  const handleDelete = (id: number) => {
    showConfirm({
      title: "Xóa mã giảm giá",
      message: "Bạn có chắc chắn không ?",
    }).then((result) => {
      if (result.isConfirmed) {
        deleteDiscountCodeMutation.mutate(id);
      }
    });
  };

  // Mở form Code
  const openCodeForm = (code?: DiscountCodeForm) => {
    setEditingCode(code ?? null);
    setOpen(true);
    setErrors({});

    if (code) {
      setForm({
        id: code.id,
        code: code.code,
        value: Number(code.value),
        max_usage: code.max_usage,
        expired_at: code.expired_at,
        is_active: code.is_active,
        course_id: code.course_id,
      });
    } else {
      resetForm();
    }
  };

  // Clear Form
  const resetForm = () => {
    setForm({
      id: null,
      code: "",
      value: 5000,
      max_usage: null,
      expired_at: null,
      is_active: false,
      course_id: null,
    });
  };

  return {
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
  };
}
