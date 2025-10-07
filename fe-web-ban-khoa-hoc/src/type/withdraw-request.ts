type WithdrawRequest = {
  id: number;
  amount: number;
  status: string;
  bank_name: string;
  account_number: string;
  account_holder_name: string;
  note: string;
  created_at: string;
  updated_at: string;
};

type WithdrawRequestsResponse = {
  data: WithdrawRequest[];
  total: number;
  totalPages: number;
};

export type { WithdrawRequest, WithdrawRequestsResponse };
