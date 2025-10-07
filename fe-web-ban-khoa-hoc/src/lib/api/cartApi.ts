import { privateApi } from "../axios/axiosInstances";

export const getMyCart = async () => {
  try {
    const res = await privateApi.get("/cart/me");
    return res.data;
  } catch (error) {
    throw error;
  }
};

export const addToCart = async (course_id: number, discount_id?: number) => {
  try {
    const res = await privateApi.post("/cart", {
      course_id,
      discount_code_id: discount_id,
    });
    return res.data;
  } catch (error: any) {
    throw error;
  }
};

export const removeFromCart = async (course_id: number) => {
  try {
    const res = await privateApi.delete("/cart", { data: { course_id } });
    return res.data;
  } catch (error: any) {
    throw error;
  }
};
