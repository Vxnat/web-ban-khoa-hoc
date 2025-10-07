import { BankAccount } from "@/type/bank-account";
import { Button } from "../../button";
import { Pin } from "lucide-react";

export default function BankAccountCard({
  account,
  handleOpenForm,
  handleDelete,
}: {
  account: BankAccount;
  handleOpenForm: (account: BankAccount) => void;
  handleDelete: (id: number) => void;
}) {
  return (
    <div className="relative space-y-2 border p-4 rounded-xl shadow">
      {account.is_default && <Pin className="absolute top-2 right-2" />}
      {account.bank_name && (
        <p>
          <strong>Ngân hàng:</strong> {account.bank_name}
        </p>
      )}
      <p>
        <strong>Chủ tài khoản:</strong> {account.account_holder_name}
      </p>
      <p>
        <strong>Số tài khoản:</strong> {account.account_number}
      </p>
      <div className="flex gap-2 pt-2">
        <Button size="sm" onClick={() => handleOpenForm(account)}>
          Chỉnh sửa
        </Button>
        <Button
          variant="destructive"
          size="sm"
          onClick={() => handleDelete(account.id)}
        >
          Xóa
        </Button>
      </div>
    </div>
  );
}
