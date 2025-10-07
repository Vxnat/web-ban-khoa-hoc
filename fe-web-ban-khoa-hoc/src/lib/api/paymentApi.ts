import { PaymentStatusValue } from "@/type/payment";
import { privateApi } from "../axios/axiosInstances";

export const createOrder = async (data: {
  cart_ids: number[];
  payment_method: string;
}) => {
  try {
    const res = await privateApi.post("/payments", {
      cart_ids: data.cart_ids,
      payment_method: data.payment_method,
    });
    return res.data;
  } catch (error) {
    throw error;
  }
};

export const cancelOrder = async (payment_id: string) => {
  try {
    const res = await privateApi.put(`/payments/${payment_id}/cancel`);
    return res.data;
  } catch (error) {
    throw error;
  }
};

export const getMyOrders = async (params: {
  limit: number;
  page: number;
  keyword?: string;
  status?: PaymentStatusValue | "all";
  time?: "newest" | "oldest";
}) => {
  try {
    const res = await privateApi.get("/payments/me", {
      params,
    });
    return res.data;
  } catch (error) {
    throw error;
  }
};

export const getMyRevenues = async (params: {
  limit: number;
  page: number;
  startDate?: string;
  endDate?: string;
  keyword?: string;
  status?: PaymentStatusValue | "all";
  time?: "newest" | "oldest";
}) => {
  try {
    const res = await privateApi.get("/payments/me/revenues", {
      params,
    });
    return res.data;
  } catch (error) {
    throw error;
  }
};

export const getMyTotalRevenues = async (params: {
  startDate: string;
  endDate: string;
}) => {
  try {
    const res = await privateApi.get("/payments/me/total-revenues", {
      params,
    });
    return res.data;
  } catch (error) {
    throw error;
  }
};

export const getMyRevenuesByYear = async (params: { year: number }) => {
  try {
    const res = await privateApi.get("/payments/me/revenues-by-year", {
      params,
    });
    return res.data;
  } catch (error) {
    throw error;
  }
};

export const getMyRevenuesByCourse = async (params: {
  startDate: string;
  endDate: string;
}) => {
  try {
    const res = await privateApi.get("/payments/me/revenues-by-course", {
      params,
    });
    return res.data;
  } catch (error) {
    throw error;
  }
};

export const getAllPayments = async (params: {
  limit: number;
  page: number;
  keyword: string;
  status: PaymentStatusValue | "all";
  startDate: string;
  endDate: string;
}) => {
  try {
    const res = await privateApi.get("/payments", {
      params,
    });
    return res.data;
  } catch (error) {
    throw error;
  }
};

export const getRevenuesByYear = async (params: { year: number }) => {
  try {
    const res = await privateApi.get("/payments/revenues-by-year", {
      params,
    });
    return res.data;
  } catch (error) {
    throw error;
  }
};

export const getTotalRevenues = async (params: {
  startDate: string;
  endDate: string;
}) => {
  try {
    const res = await privateApi.get("/payments/total-revenues", {
      params,
    });
    return res.data;
  } catch (error) {
    throw error;
  }
};

export const getTopInstructors = async (params: {
  startDate: string;
  endDate: string;
}) => {
  try {
    const res = await privateApi.get("/payments/top-instructors", {
      params,
    });
    return res.data;
  } catch (error) {
    throw error;
  }
};

export const getTopCourses = async (params: {
  startDate: string;
  endDate: string;
}) => {
  try {
    const res = await privateApi.get("/payments/top-courses", {
      params,
    });
    return res.data;
  } catch (error) {
    throw error;
  }
};
