import { z } from "zod";

const createCategorySchema = z.object({
  name: z
    .string("Tên danh mục không được để trống")
    .min(3, "Tên danh mục không được ít hơn 3 ký tự")
    .max(100, "Tên danh mục không được quá 100 ký tự")
    .trim(),
  parent_id: z.number().optional().nullable(),
});

const updateCategorySchema = z.object({
  name: z
    .string()
    .min(3, "Tên danh mục không được ít hơn 3 ký tự")
    .max(100, "Tên danh mục không được quá 100 ký tự")
    .trim()
    .optional(),
});

const handleCreateCategoryValidation = async (data: any) => {
  return await createCategorySchema.parseAsync(data);
};

const handleUpdateCategoryValidation = async (data: any) => {
  return await updateCategorySchema.parseAsync(data);
};

export { handleCreateCategoryValidation, handleUpdateCategoryValidation };
