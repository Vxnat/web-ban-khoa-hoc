import { privateApi } from "../axios/axiosInstances";

export const getMyWithdrawRequests = async () => {
  const res = await privateApi.get("/withdraw-requests/me");
  return res.data;
};

export const createWithdrawRequest = async (data: any) => {
  const res = await privateApi.post("/withdraw-requests", data);
  return res.data;
};

export const deleteWithdrawRequest = async (id: number) => {
  const res = await privateApi.delete(`/withdraw-requests/${id}`);
  return res.data;
};
