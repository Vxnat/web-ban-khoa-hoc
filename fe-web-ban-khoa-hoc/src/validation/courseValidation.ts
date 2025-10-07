import { z } from "zod";

// ✅ CREATE SCHEMA
const createCourseValidationSchema = z
  .object({
    title: z
      .string({ message: "Tiêu đề phải là ký tự" })
      .min(3, "Tiêu đề phải có ít nhất 3 ký tự")
      .max(250, "Tiêu đề không quá 250 ký tự")
      .trim(),

    description: z
      .string({ message: "Mô tả phải là ký tự" })
      .min(3, "Mô tả phải có ít nhất 3 ký tự")
      .max(250, "Mô tả không quá 250 ký tự")
      .trim()
      .optional()
      .nullable(),

    discounted_price: z
      .number({ message: "Giá khuyến mãi phải là số" })
      .min(5000, "Giá khuyến mãi không được nhỏ hơn 5000đ")
      .optional()
      .nullable(),

    original_price: z
      .number({ message: "Giá gốc phải là số" })
      .min(10000, "Giá gốc không được nhỏ hơn 10000đ"),

    categories: z
      .array(z.number(), { message: "Vui lòng nhập danh mục" })
      .min(1, "Vui lòng nhập ít nhất 1 danh mục"),

    thumbnail: z
      .instanceof(File, { message: "Thumbnail phải là file hợp lệ" })
      .optional()
      .nullable(),

    introduction: z
      .string({ message: "Giới thiệu phải là ký tự" })
      .min(3, "Giới thiệu phải có ít nhất 3 ký tự")
      .optional()
      .nullable(),

    benefits: z
      .array(z.string({ message: "Lợi ích phải là ký tự" }))
      .optional()
      .nullable(),
  })
  .refine(
    (data) =>
      data.discounted_price === null ||
      data.discounted_price === undefined ||
      data.discounted_price < data.original_price,
    {
      message: "Giá khuyến mãi phải nhỏ hơn giá gốc",
      path: ["discounted_price"],
    }
  );

// ✨ UPDATE SCHEMA
const updateCourseValidationSchema = z
  .object({
    title: z
      .string({ message: "Tiêu đề phải là ký tự" })
      .min(3, "Tiêu đề phải có ít nhất 3 ký tự")
      .max(250, "Tiêu đề không quá 250 ký tự")
      .trim()
      .optional(),

    description: z
      .string({ message: "Mô tả phải là ký tự" })
      .min(3, "Mô tả phải có ít nhất 3 ký tự")
      .max(250, "Mô tả không quá 250 ký tự")
      .trim()
      .optional()
      .nullable(),

    discounted_price: z
      .number({ message: "Giá khuyến mãi phải là số" })
      .min(5000, "Giá khuyến mãi không được nhỏ hơn 5000đ")
      .optional()
      .nullable(),

    original_price: z
      .number({ message: "Giá gốc phải là số" })
      .min(10000, "Giá gốc không được nhỏ hơn 10000đ")
      .optional(),

    categories: z
      .array(z.number(), { message: "Vui lòng nhập danh mục" })
      .min(1, "Vui lòng nhập ít nhất 1 danh mục")
      .optional(),

    thumbnail: z
      .instanceof(File, { message: "Thumbnail phải là file hợp lệ" })
      .optional()
      .nullable(),

    introduction: z
      .string({ message: "Giới thiệu phải là ký tự" })
      .min(3, "Giới thiệu phải có ít nhất 3 ký tự")
      .optional()
      .nullable(),

    benefits: z
      .array(z.string({ message: "Lợi ích phải là ký tự" }))
      .optional()
      .nullable(),
  })
  .refine(
    (data) =>
      data.discounted_price === null ||
      data.discounted_price === undefined ||
      data.original_price === undefined ||
      data.discounted_price < data.original_price,
    {
      message: "Giá khuyến mãi phải nhỏ hơn giá gốc",
      path: ["discounted_price"],
    }
  );

const handleCreateCourseValidation = async (data: any) => {
  return await createCourseValidationSchema.parseAsync(data);
};

const handleUpdateCourseValidation = async (data: any) => {
  return await updateCourseValidationSchema.parseAsync(data);
};

export { handleCreateCourseValidation, handleUpdateCourseValidation };
