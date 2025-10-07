import { getMyBankAccounts } from "@/lib/api/userBankAccountApi";
import { BankAccountResponse } from "@/type/bank-account";
import { useQuery } from "@tanstack/react-query";

export default function useMyBankAccount() {
  const { data: bankAccounts, isLoading: isLoadingBankAccounts } =
    useQuery<BankAccountResponse>({
      queryKey: ["bank-accounts"],
      queryFn: getMyBankAccounts,
    });

  return {
    bankAccounts,
    isLoadingBankAccounts,
  };
}
