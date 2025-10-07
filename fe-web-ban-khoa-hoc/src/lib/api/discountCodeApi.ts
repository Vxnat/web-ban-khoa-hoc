import { privateApi } from "../axios/axiosInstances";

export const applyDiscountCode = async ({
  code,
  courseId,
}: {
  code: string;
  courseId: number;
}) => {
  try {
    const res = await privateApi.get(`/discount-codes/apply`, {
      params: {
        code,
        courseId,
      },
    });
    return res.data;
  } catch (error: any) {
    throw error;
  }
};

export const getMyDiscountCodes = async (params: {
  limit: number;
  page: number;
  keyword: string;
  courseId: number;
}) => {
  try {
    const res = await privateApi.get("/discount-codes/me", {
      params,
    });
    return res.data;
  } catch (error: any) {
    throw error;
  }
};

export const createDiscountCode = async (data: any) => {
  try {
    const res = await privateApi.post("/discount-codes", data);
    return res.data;
  } catch (error: any) {
    throw error;
  }
};

export const updateDiscountCode = async (discountCodeId: number, data: any) => {
  try {
    const res = await privateApi.put(`/discount-codes/${discountCodeId}`, data);
    return res.data;
  } catch (error: any) {
    throw error;
  }
};

export const deleteDiscountCode = async (discountCodeId: number) => {
  try {
    const res = await privateApi.delete(`/discount-codes/${discountCodeId}`);
    return res.data;
  } catch (error: any) {
    throw error;
  }
};
