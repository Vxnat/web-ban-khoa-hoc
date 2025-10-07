"use client";

import { Button } from "@/components/ui/button";
import BankAccountCard from "@/components/ui/instructor/card/bank-account-card";
import { BankAccountDialog } from "@/components/ui/instructor/form/bank-account-form";
import SkeletonBankAccountCard from "@/components/ui/skeleton/instructor/skeleton-bank-account-card";
import useBankAccountPage from "@/hooks/bank-account/useBankAccountPage";
import { BankAccount } from "@/type/bank-account";
import { Toaster } from "sonner";
export default function BankAccountPage() {
  const {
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
  } = useBankAccountPage();

  return (
    <div className="max-w-lg mx-auto space-y-4">
      <Toaster position="top-right" />
      <h1 className="text-xl font-semibold">Phương thức nhận tiền</h1>

      {bankAccounts?.data && bankAccounts?.data.length < 3 ? (
        <Button onClick={() => handleOpenForm()}>
          Thêm phương thức nhận tiền
        </Button>
      ) : (
        <p className="text-sm text-muted-foreground">
          Mỗi tài khoản chỉ có tối đa 3 phương thức nhận tiền
        </p>
      )}

      {isLoadingBankAccounts ? (
        Array.from({ length: 3 }).map((_, i) => (
          <SkeletonBankAccountCard key={i} />
        ))
      ) : !bankAccounts?.data.length ? (
        <p className="text-center text-muted-foreground text-sm">
          Chưa có phương thức nhận tiền
        </p>
      ) : (
        bankAccounts.data.map((account: BankAccount) => (
          <BankAccountCard
            key={account.id}
            account={account}
            handleOpenForm={handleOpenForm}
            handleDelete={handleDelete}
          />
        ))
      )}

      {/* BankAccountForm  */}
      <BankAccountDialog
        open={open}
        setOpen={setOpen}
        form={form}
        setForm={setForm}
        errors={errors}
        editingAccount={editingAccount}
        handleAction={handleAddOrUpdate}
      />
    </div>
  );
}
