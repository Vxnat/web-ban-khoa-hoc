import Roles from "@/constants/role";
import { z } from "zod";

const createNotificationSchema = z.object({
  title: z
    .string("Tiêu đề không được để trống")
    .min(1, "Tiêu đề không được để trống")
    .max(255, "Tiêu đề không được quá 255 ký tự")
    .trim(),
  content: z
    .string("Nội dung không được để trống")
    .min(1, "Nội dung không được để trống")
    .trim(),
  target_role: z.enum(Roles.map((r) => r.value)).default("all"),
  is_important: z.boolean().default(false),
});

const updateNotificationSchema = z.object({
  title: z
    .string("Tiêu đề không được để trống")
    .min(1, "Tiêu đề không được để trống")
    .max(255, "Tiêu đề không được quá 255 ký tự")
    .trim()
    .optional(),
  content: z
    .string("Nội dung không được để trống")
    .min(1, "Nội dung không được để trống")
    .trim()
    .optional(),
  target_role: z.enum(Roles.map((r) => r.value)).optional(),
  is_important: z.boolean().optional(),
});

const handleCreateNotificationValidation = async (data: any) => {
  return await createNotificationSchema.parseAsync(data);
};

const handleUpdateNotificationValidation = async (data: any) => {
  return await updateNotificationSchema.parseAsync(data);
};

export {
  handleCreateNotificationValidation,
  handleUpdateNotificationValidation,
};
