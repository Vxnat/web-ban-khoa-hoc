import { z } from "zod";

// ✅ Schema dùng cho CREATE
const createCourseSectionSchema = z.object({
  course_id: z.string({ message: "ID khóa học không hợp lệ" }),
  title: z
    .string({ message: "Tiêu đề phải là ký tự" })
    .min(3, "Tiêu đề phải có ít nhất 3 ký tự")
    .max(255, "Tiêu đề không vượt quá 255 ký tự")
    .trim(),
});

// ✅ Schema dùng cho UPDATE (cho phép thiếu các trường)
const updateCourseSectionSchema = z.object({
  course_id: z.string().optional(),

  title: z
    .string()
    .min(3, "Tiêu đề phải có ít nhất 3 ký tự")
    .max(255, "Tiêu đề không vượt quá 255 ký tự")
    .trim()
    .optional(),
});

const handleCreateSectionValidation = async (data: any) => {
  return await createCourseSectionSchema.parseAsync(data);
};

const handleUpdateSectionValidation = async (data: any) => {
  return await updateCourseSectionSchema.parseAsync(data);
};

export { handleCreateSectionValidation, handleUpdateSectionValidation };
