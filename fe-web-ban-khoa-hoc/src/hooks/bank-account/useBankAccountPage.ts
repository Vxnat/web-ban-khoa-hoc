import useMyBankAccount from "@/hooks/bank-account/useMyBankAccount";
import {
  createBankAccount,
  deleteBankAccount,
  updateBankAccount,
} from "@/lib/api/userBankAccountApi";
import { BankAccount } from "@/type/bank-account";
import { cleanFormData, getChangedFields } from "@/utils/FormData";
import { showConfirm } from "@/utils/Notification";
import {
  handleCreateBankValidation,
  handleUpdateBankValidation,
} from "@/validation/bankAccountValidation";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "sonner";
import useBankAccount from "./useBankAccount";

export default function useBankAccountPage() {
  const queryClient = useQueryClient();
  const [form, setForm] = useState<BankAccount>({
    id: 0,
    bank_name: "",
    account_number: 0,
    account_holder_name: "",
    is_default: false,
  });
  const [open, setOpen] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [editingAccount, setEditingAccount] = useState<BankAccount | null>(
    null
  );

  // Get bank accounts
  const { bankAccounts, isLoadingBankAccounts } = useMyBankAccount();

  // use BankAccount
  const {
    createBankAccountMutation,
    updateBankAccountMutation,
    deleteBankAccountMutation,
  } = useBankAccount();

  // Open form
  const handleOpenForm = (account?: any) => {
    setErrors({});
    setOpen(true);
    if (account) {
      setEditingAccount(account);
      setForm(account);
    } else {
      setEditingAccount(null);
      clearForm();
    }
  };

  // Clear form
  const clearForm = () => {
    setForm({
      id: 0,
      bank_name: "",
      account_number: 0,
      account_holder_name: "",
      is_default: false,
    });
  };

  // Add or update
  const handleAddOrUpdate = async () => {
    setErrors({});
    let dataToSend: any = {};

    try {
      if (editingAccount) {
        const change = getChangedFields(form, editingAccount);
        if (Object.keys(change).length === 0) {
          return;
        }

        await handleUpdateBankValidation(change);
        dataToSend = change;

        updateBankAccountMutation.mutate({
          id: editingAccount.id,
          data: dataToSend,
        });
      } else {
        dataToSend = cleanFormData(form);

        await handleCreateBankValidation(dataToSend);

        createBankAccountMutation.mutate(dataToSend);
      }
      setOpen(false);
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

  // Delete
  const handleDelete = (id: number) => {
    showConfirm({
      title: "Xóa phương thức nhận tiền",
      message: "Bạn có chắc chắn không ?",
    }).then((result) => {
      if (result.isConfirmed) {
        deleteBankAccountMutation.mutate(id);
      }
    });
  };

  return {
    form,
    setForm,
    open,
    setOpen,
    errors,
    editingAccount,
    handleOpenForm,
    handleAddOrUpdate,
    handleDelete,
    bankAccounts,
    isLoadingBankAccounts,
  };
}
