import { z } from "zod";

// ✅ CREATE schema
const createDiscountCodeSchema = z
  .object({
    code: z
      .string({ message: "Mã giảm giá không hợp lệ" })
      .min(1, "Vui lòng nhập mã giảm giá")
      .max(50, "Mã không quá 50 ký tự"),

    value: z
      .number({ message: "Giá trị phải là số" })
      .min(5000, "Giá trị phải >= 5000"),

    max_usage: z
      .number()
      .int("Số lần sử dụng phải là số nguyên")
      .positive("Số lần phải > 0")
      .optional()
      .nullable(),

    is_active: z.boolean(),

    expired_at: z.union([z.coerce.date(), z.null()]).optional().nullable(),

    course_id: z.number({ message: "Vui lòng chọn khóa học" }).int(),
  })
  .refine(
    (data) => {
      if (!data.expired_at) return true;
      return new Date(data.expired_at).getTime() > Date.now();
    },
    {
      message: "Ngày hết hạn phải sau thời điểm hiện tại",
      path: ["expired_at"],
    }
  );

// ✅ UPDATE schema: tất cả đều optional
const updateDiscountCodeSchema = z
  .object({
    code: z
      .string({ message: "Mã giảm giá không hợp lệ" })
      .min(1, "Vui lòng nhập mã giảm giá")
      .max(50, "Mã không quá 50 ký tự")
      .optional(),

    value: z
      .number({ message: "Giá trị phải là số" })
      .min(5000, "Giá trị phải >= 5000")
      .optional(),

    max_usage: z
      .union([
        z.number().int().positive({ message: "Số lượt dùng phải > 0" }),
        z.null(),
      ])
      .optional(),

    is_active: z.boolean().optional(),

    expired_at: z.union([z.coerce.date(), z.null()]).optional(),

    course_id: z.number({ message: "Vui lòng chọn khóa học" }).int().optional(),
  })
  .refine(
    (data) => {
      if (!data.expired_at) return true;
      return new Date(data.expired_at).getTime() > Date.now();
    },
    {
      message: "Ngày hết hạn phải sau thời điểm hiện tại",
      path: ["expired_at"],
    }
  );

const handleCreateDiscountValidation = async (data: any) => {
  return await createDiscountCodeSchema.parseAsync(data);
};

const handleUpdateDiscountValidation = async (data: any) => {
  return await updateDiscountCodeSchema.parseAsync(data);
};

export { handleCreateDiscountValidation, handleUpdateDiscountValidation };
