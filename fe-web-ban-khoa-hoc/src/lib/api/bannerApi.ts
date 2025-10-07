import { privateApi, publicApi } from "../axios/axiosInstances";

export const getAllBanners = async () => {
  try {
    const res = await privateApi.get("/banners");
    return res.data;
  } catch (error) {
    throw error;
  }
};

export const getAllActiveBanners = async () => {
  try {
    const res = await publicApi.get("/banners/active");
    return res.data;
  } catch (error) {
    throw error;
  }
};

export const createBanner = async (data: any) => {
  try {
    const res = await privateApi.post("/banners", data);
    return res.data;
  } catch (error) {
    throw error;
  }
};

export const updateBanner = async (banner_id: number, data: any) => {
  try {
    const res = await privateApi.put(`/banners/${banner_id}`, data);
    return res.data;
  } catch (error) {
    throw error;
  }
};

export const updateOrderBanners = async (data: any) => {
  try {
    const res = await privateApi.put("/banners/order", data);
    return res.data;
  } catch (error) {
    throw error;
  }
};

export const deleteBanner = async (banner_id: number) => {
  try {
    const res = await privateApi.delete(`/banners/${banner_id}`);
    return res.data;
  } catch (error) {
    throw error;
  }
};
