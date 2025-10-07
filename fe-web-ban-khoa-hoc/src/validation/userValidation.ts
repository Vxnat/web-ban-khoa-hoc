import { z } from "zod";

// Enum Giới tính
const genderEnum = z.enum(["male", "female"]);

const updateUserSchema = z.object({
  name: z
    .string({ message: "Tên phải là chuỗi" })
    .min(3, "Tên phải có ít nhất 3 ký tự")
    .max(50, "Tên không quá 50 ký tự")
    .optional(),

  avatar_url: z
    .instanceof(File, { message: "Ảnh đại diện phải là file hợp lệ" })
    .optional()
    .nullable(),

  dob: z.union([z.coerce.date(), z.null()]).optional(),

  gender: genderEnum.optional().nullable(),
});

export const handleUpdateUserValidation = async (data: any) => {
  return await updateUserSchema.parseAsync(data);
};
