import {
  createBankAccount,
  deleteBankAccount,
  updateBankAccount,
} from "@/lib/api/userBankAccountApi";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

export default function useBankAccount() {
  const queryClient = useQueryClient();

  const createBankAccountMutation = useMutation({
    mutationFn: (data: any) => createBankAccount(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["bank-accounts"] });
      toast.success("Đã thêm phương thức nhận tiền");
    },
  });

  const updateBankAccountMutation = useMutation({
    mutationFn: ({ id, data }: { id: number; data: any }) =>
      updateBankAccount(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["bank-accounts"] });
      toast.success("Đã cập nhật phương thức nhận tiền");
    },
  });

  const deleteBankAccountMutation = useMutation({
    mutationFn: (id: number) => deleteBankAccount(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["bank-accounts"] });
      toast.success("Đã xóa phương thức nhận tiền");
    },
  });

  return {
    createBankAccountMutation,
    updateBankAccountMutation,
    deleteBankAccountMutation,
  };
}
