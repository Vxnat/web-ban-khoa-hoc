import { privateApi } from "../axios/axiosInstances";

export const getMyTotalBalance = async () => {
  const res = await privateApi.get("/instructor-earnings/me/total-balance");
  return res.data;
};
