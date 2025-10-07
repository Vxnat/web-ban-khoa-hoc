import { toast } from "sonner";
import { useEffect, useState } from "react";
import useAllCategories from "@/hooks/category/useAllCategories";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { createCourse, getCourseById, updateCourse } from "@/lib/api/courseApi";
import { Category } from "@/type/category";
import { cleanFormData, getChangedFields } from "@/utils/FormData";
import {
  handleCreateCourseValidation,
  handleUpdateCourseValidation,
} from "@/validation/courseValidation";
import { showConfirm } from "@/utils/Notification";
import { uploadToCloudinary } from "@/lib/cloudinary/cloudinary";

type CourseForm = {
  title: string;
  description: string | null;
  thumbnail: string | File | null;
  original_price: number;
  discounted_price: number | null;
  benefits: string[];
  introduction: string | null;
  categories: number[];
};

type CourseFormResponse = {
  data: {
    title: string;
    description: string | null;
    thumbnail: string | null;
    original_price: number;
    discounted_price: number | null;
    benefits: string;
    introduction: string | null;
    categories: Category[];
  };
};

export default function useCourseForm({
  courseId,
  mode,
}: {
  courseId: number;
  mode: "add" | "edit";
}) {
  const [form, setForm] = useState<CourseForm>({
    title: "",
    description: null,
    thumbnail: null,
    original_price: 10000,
    discounted_price: null,
    benefits: [],
    introduction: null,
    categories: [],
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [thumbnail, setThumbnail] = useState<string | null>(null);

  const { data: course, isLoading: isLoadingCourse } =
    useQuery<CourseFormResponse>({
      queryKey: ["course", courseId],
      queryFn: () => getCourseById(courseId ?? 0),
      enabled: !!courseId && mode === "edit",
      placeholderData: keepPreviousData,
    });

  // Set form from course
  useEffect(() => {
    if (course) {
      setForm({
        title: course.data.title,
        description: course.data.description,
        thumbnail: course.data.thumbnail,
        original_price: Number(course.data.original_price),
        discounted_price: Number(course.data.discounted_price),
        benefits: JSON.parse(course.data.benefits) || [],
        introduction: course.data.introduction,
        categories: course.data.categories.map((cat: any) => cat.id),
      });
      setThumbnail(course.data.thumbnail);
    }
  }, [course]);
  const { categories: menu } = useAllCategories();

  // Thay đổi form
  const handleFormChange = (e: any) => {
    const key = e.target.name;
    let value = e.target.value;
    const isFile = e.target.type === "file";
    if (isFile) {
      const file = e.target.files?.[0];
      if (file) {
        const url = URL.createObjectURL(file);
        setForm((prev: any) => ({ ...prev, [key]: file }));
        if (key === "thumbnail") setThumbnail(url);
      }
    } else {
      // nếu xóa disc thì sẽ bị lỗi
      if (key === "original_price" || key === "discounted_price") {
        value = value ? parseInt(value) : null;
      }
      setForm((prev: any) => ({ ...prev, [key]: value }));
    }
  };

  // Chọn danh mục
  const handleSelectCategory = (id: number) => {
    if (!form.categories.includes(id)) {
      setForm((prev: any) => ({
        ...prev,
        categories: [...prev.categories, id],
      }));
    }
  };

  // Xóa thẻ danh mục
  const removeCategory = (id: number) => {
    setForm((prev: any) => ({
      ...prev,
      categories: prev.categories.filter((cat: any) => cat !== id),
    }));
  };

  // Thêm course
  const handleAdd = async () => {
    try {
      let formToSend = cleanFormData(form); // 🔥 Dữ liệu đã được làm sạch

      // Validation
      await handleCreateCourseValidation(formToSend);

      // Clear Error
      setErrors({});
      // Xác nhận
      showConfirm({
        title: "Thêm khóa học",
        message: "Bạn có chắc chắn không ?",
      }).then(async (result) => {
        if (result.isConfirmed) {
          try {
            setLoading(true);
            // Nếu có thumbnail thì upload về Cloudinary để lấy về URL
            if (form.thumbnail instanceof File) {
              const data = await uploadToCloudinary(form.thumbnail);
              formToSend.thumbnail = data?.url;
            }

            // Tạo khóa học
            await createCourse(formToSend);
            clearForm();
            toast.success("Thêm khóa học thành công");
          } catch (error: any) {
            toast.error(error.message);
          } finally {
            setLoading(false);
          }
        }
      });
    } catch (err: any) {
      if (err.name === "ZodError") {
        // ✅ Hiển thị lỗi tất cả field nếu cần
        const fieldErrors = err.issues.reduce((acc: any, e: any) => {
          acc[e.path[0]] = e.message;
          return acc;
        }, {});
        setErrors(fieldErrors);
      }
    }
  };

  // Cập nhật Course
  const handleUpdate = async () => {
    try {
      // Làm sạch dữ liệu và chỉ lấy các field đã bị thay đổi
      let formToSend = getChangedFields(form, {
        ...course?.data,
        benefits: JSON.parse(course?.data?.benefits || "[]"),
        categories: course?.data.categories.map((cat: any) => cat.id),
      });

      // Nếu không có gì thay đổi
      if (Object.keys(formToSend).length === 0) return;

      // Validation
      await handleUpdateCourseValidation(formToSend);

      console.log(formToSend);

      // Xóa hết lỗi
      setErrors({});

      // Hỏi xác nhận
      showConfirm({
        title: "Cập nhật khóa học",
        message: "Bạn có chắc chắn không ?",
      }).then(async (result) => {
        if (result.isConfirmed) {
          try {
            setLoading(true);

            // Nếu tồn tại file ảnh hoặc video , upload rồi gán lại URL
            if (form.thumbnail instanceof File) {
              const data = await uploadToCloudinary(form.thumbnail);
              formToSend.thumbnail = data?.url;
            }

            courseId && (await updateCourse(courseId, formToSend));
            toast.success("Cập nhật khóa học thành công");
          } catch (error: any) {
          } finally {
            setLoading(false);
          }
        }
      });
    } catch (err: any) {
      if (err.name === "ZodError") {
        // ✅ Hiển thị lỗi tất cả field nếu cần
        const fieldErrors = err.issues.reduce((acc: any, e: any) => {
          acc[e.path[0]] = e.message;
          return acc;
        }, {});
        setErrors(fieldErrors);
      }
    }
  };

  // Clear form
  const clearForm = () => {
    setForm({
      title: "",
      description: null,
      thumbnail: null,
      original_price: 0,
      discounted_price: null,
      benefits: [],
      introduction: null,
      categories: [],
    });
    setThumbnail(null);
  };

  return {
    isLoadingCourse,
    form,
    setForm,
    handleFormChange,
    thumbnail,
    errors,
    loading,
    removeCategory,
    handleAdd,
    handleUpdate,
    menu,
    handleSelectCategory,
  };
}
