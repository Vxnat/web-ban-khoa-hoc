import { privateApi } from "../axios/axiosInstances";

export const getMyNoification = async (params: {
  limit: number;
  page: number;
}) => {
  try {
    const response = await privateApi.get("/user-notifications/me", {
      params,
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const getMyNoificationPagination = async (params: {
  limit: number;
  page: number;
  level: string;
}) => {
  try {
    const response = await privateApi.get("/user-notifications/me/pagination", {
      params,
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const markAsReadPersonalNotis = async (ids: number[]) => {
  try {
    await privateApi.put(`/user-notifications/read`, {
      ids,
    });
  } catch (error: any) {
    throw error;
  }
};
