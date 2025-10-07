import { privateApi } from "../axios/axiosInstances";

export const getGlobalNotificationsByAdmin = async (params: {
  limit: number;
  page: number;
  role: string;
  level: string;
  keyword: string;
  startDate: string;
  endDate: string | null;
}) => {
  try {
    const res = await privateApi.get("/global-notifications/pagination/admin", {
      params,
    });
    return res.data;
  } catch (error) {
    throw error;
  }
};

export const getGlobalNotifications = async (params: {
  limit: number;
  page: number;
}) => {
  try {
    const res = await privateApi.get("/global-notifications", {
      params,
    });
    return res.data;
  } catch (error) {
    throw error;
  }
};

export const getGlobalNotificationsPagination = async (params: {
  limit: number;
  page: number;
  level: string;
}) => {
  try {
    const res = await privateApi.get("/global-notifications/pagination", {
      params,
    });
    return res.data;
  } catch (error) {
    throw error;
  }
};

export const createGlobalNoti = async (data: any) => {
  try {
    const res = await privateApi.post("/global-notifications", data);
    return res.data;
  } catch (error) {
    throw error;
  }
};

export const updateGlobalNoti = async (id: number, data: any) => {
  try {
    const res = await privateApi.put(`/global-notifications/${id}`, data);
    return res.data;
  } catch (error) {
    throw error;
  }
};

export const deleteGlobalNoti = async (id: number) => {
  try {
    await privateApi.delete(`/global-notifications/${id}`);
  } catch (error) {
    throw error;
  }
};

export const markAsReadGlobalNotis = async (ids: number[]) => {
  try {
    await privateApi.put(`/global-notifications/read`, {
      ids,
    });
  } catch (error: any) {
    throw error;
  }
};
