import { privateApi } from "../axios/axiosInstances";

export const getAllUsers = async (params: {
  limit: number;
  page: number;
  keyword: string;
  status: string;
  role: string;
}) => {
  try {
    const res = await privateApi.get("/users", {
      params,
    });
    return res.data;
  } catch (error: any) {
    throw error;
  }
};

export const getRegistrationByYear = async (params: { year: number }) => {
  try {
    const res = await privateApi.get(`/users/registrations-by-year`, {
      params,
    });
    return res.data;
  } catch (error: any) {
    throw error;
  }
};

export const getUserRate = async () => {
  try {
    const res = await privateApi.get(`/users/rate`);
    return res.data;
  } catch (error: any) {
    throw error;
  }
};

export const updateUser = async (data: any) => {
  try {
    const res = await privateApi.put("/users", data);
    return res.data;
  } catch (error: any) {
    throw error;
  }
};

export const updateUserRole = async (data: any) => {
  try {
    const res = await privateApi.put("/users/role", data);
    return res.data;
  } catch (error: any) {
    throw error;
  }
};

export const updateUserStatus = async (data: any) => {
  try {
    const res = await privateApi.put("/users/status", data);
    return res.data;
  } catch (error: any) {
    throw error;
  }
};
