import { z } from "zod";

const createBannerSchema = z.object({
  title: z
    .string("Tiêu đề không được để trống")
    .min(1, "Tiêu đề không được để trống")
    .max(255, "Tiêu đề không được quá 255 ký tự")
    .trim(),
  image_url: z.instanceof(File, { message: "Vui lòng chọn hình ảnh" }),
  link_url: z
    .string("Tiêu đề không được để trống")
    .url("Định dạng URL không hợp lệ"),
  is_active: z.boolean().optional(),
});

const updateBannerSchema = z.object({
  title: z
    .string()
    .min(1, "Tiêu đề không được để trống")
    .max(255, "Tiêu đề không được quá 255 ký tự")
    .trim()
    .optional(),
  image_url: z
    .instanceof(File, { message: "Vui lòng chọn hình ảnh" })
    .optional(),
  link_url: z.string().url("Định dạng URL không hợp lệ").optional(),
  is_active: z.boolean().optional(),
});

const handleCreateBannerValidation = async (data: any) => {
  return await createBannerSchema.parseAsync(data);
};

const handleUpdateBannerValidation = async (data: any) => {
  return await updateBannerSchema.parseAsync(data);
};

export { handleCreateBannerValidation, handleUpdateBannerValidation };
