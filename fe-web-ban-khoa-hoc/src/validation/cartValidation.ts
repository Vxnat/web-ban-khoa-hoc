import { z } from "zod";

const createCartSchema = z.object({
  course_id: z.number({ message: "Mã khóa học phải là số" }),
  discount_code_id: z
    .number({ message: "Id mã giảm giá phải là số" })
    .optional(),
});

const deleteCartSchema = z.object({
  course_id: z.number({ message: "Mã khóa học phải là số" }),
});

const handleCreateCartValidation = async (data: {
  course_id: number;
  discount_code_id?: number;
}) => {
  return await createCartSchema.parseAsync(data);
};

const handleDeleteCartValidation = async (data: { course_id: number }) => {
  return await deleteCartSchema.parseAsync(data);
};

export { handleCreateCartValidation, handleDeleteCartValidation };
