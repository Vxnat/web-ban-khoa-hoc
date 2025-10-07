import { toast } from "sonner";
import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { getMyTotalBalance } from "@/lib/api/instructorEarningApi";
import { MyTotalBalancesResponse } from "@/type/instructor-earning";
import { useEffect, useState } from "react";
import useMyBankAccount from "@/hooks/bank-account/useMyBankAccount";
import {
  createWithdrawRequest,
  getMyWithdrawRequests,
} from "@/lib/api/withdrawRequestApi";
import { WithdrawRequestsResponse } from "@/type/withdraw-request";
import usePagination from "@/hooks/pagination/usePagination";
import { handleCreateWithdrawRequestValidation } from "@/validation/withdrawRequestValidation";
import { showConfirm } from "@/utils/Notification";

export default function useWithdrawPage() {
  const queryClient = useQueryClient();
  const { page, handlePageChange } = usePagination();
  const [form, setForm] = useState<{
    amount: number;
    bankAccountId: number;
  }>({
    amount: 0,
    bankAccountId: 0,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleFormChange = (key: string, value: number) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const { data: totalBalances, isLoading: isLoadingTotalBalances } =
    useQuery<MyTotalBalancesResponse>({
      queryKey: ["total-balances"],
      queryFn: getMyTotalBalance,
      placeholderData: keepPreviousData,
    });

  // Get bank accounts
  const { bankAccounts, isLoadingBankAccounts } = useMyBankAccount();

  const { data: myWithdrawRequests, isLoading: isLoadingMyWithdrawRequests } =
    useQuery<WithdrawRequestsResponse>({
      queryKey: ["my-withdraw-requests"],
      queryFn: getMyWithdrawRequests,
      placeholderData: keepPreviousData,
    });

  useEffect(() => {
    if (bankAccounts && bankAccounts.data.length > 0)
      handleFormChange(
        "bankAccountId",
        bankAccounts.data.find((item) => item.is_default)!.id
      );
  }, [bankAccounts]);

  const {
    mutate: createWithdrawRequestMutation,
    isPending: isCreateWithdrawRequest,
  } = useMutation({
    mutationFn: (data: {
      amount: number;
      bank_name: string;
      account_number: number;
      account_holder_name: string;
    }) => createWithdrawRequest(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["my-withdraw-requests"] });
      queryClient.invalidateQueries({ queryKey: ["total-balances"] });
      toast.success("Tạo thành công yêu cầu rút tiền!");
    },
  });

  const handleCreateWithdrawRequest = async () => {
    setErrors({});
    try {
      if (!totalBalances?.data) return;

      if (form.amount > totalBalances?.data.total_balances)
        return toast.error("Bạn không đủ tiền để rút");

      const bankAccount = bankAccounts?.data.find(
        (item) => item.id === form.bankAccountId
      );

      if (!bankAccount) toast.error("Vui lòng chọn phương thức thanh toán");

      const dataToSend: {
        amount: number;
        bank_name: string;
        account_number: number;
        account_holder_name: string;
      } = {
        amount: form.amount,
        bank_name: bankAccount?.bank_name || "",
        account_number: bankAccount?.account_number || 0,
        account_holder_name: bankAccount?.account_holder_name || "",
      };

      await handleCreateWithdrawRequestValidation(dataToSend);

      showConfirm({
        title: "Xác nhận rút tiền",
        message: "Bạn có chắc chắn không ?",
      }).then((result) => {
        if (result.isConfirmed) {
          createWithdrawRequestMutation(dataToSend);
        }
      });
    } catch (err: any) {
      if (err.name === "ZodError") {
        const fieldErrors = err.issues.reduce((acc: any, e: any) => {
          acc[e.path[0]] = e.message;
          return acc;
        }, {});
        setErrors(fieldErrors);
      }
    }
  };

  return {
    page,
    handlePageChange,
    form,
    handleFormChange,
    errors,
    bankAccounts,
    isLoadingBankAccounts,
    totalBalances,
    isLoadingTotalBalances,
    myWithdrawRequests,
    isLoadingMyWithdrawRequests,
    handleCreateWithdrawRequest,
    isCreateWithdrawRequest,
  };
}
