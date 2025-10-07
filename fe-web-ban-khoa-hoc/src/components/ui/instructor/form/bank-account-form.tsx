"use client";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Toaster } from "sonner";
import { Checkbox } from "../../checkbox";
import { Label } from "../../label";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { BankAccount } from "@/type/bank-account";

export function BankAccountDialog({
  open,
  setOpen,
  form,
  setForm,
  errors,
  editingAccount,
  handleAction,
}: {
  open: boolean;
  setOpen: (open: boolean) => void;
  form: BankAccount;
  setForm: (form: any) => void;
  errors: Record<string, string>;
  editingAccount: BankAccount | null;
  handleAction: (data: any) => void;
}) {
  const handleFormChange = (e: any) => {
    const { name, value } = e.target;
    setForm((prev: any) => ({ ...prev, [name]: value }));
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="sm:max-w-lg" aria-describedby={undefined}>
        <DialogHeader>
          <DialogTitle>
            {editingAccount ? "Sửa thông tin tài khoản" : "Thêm tài khoản mới"}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4 flex flex-col">
          <Toaster position="top-right" />

          <Input
            placeholder="Tên ngân hàng (VD: Vietcombank)"
            name="bank_name"
            value={form.bank_name}
            onChange={handleFormChange}
          />
          {errors.bank_name && (
            <p className="text-sm text-red-500">{errors.bank_name}</p>
          )}

          <Input
            placeholder="Số tài khoản"
            name="account_number"
            value={form.account_number}
            onChange={handleFormChange}
          />
          {errors.account_number && (
            <p className="text-sm text-red-500">{errors.account_number}</p>
          )}

          <Input
            placeholder="Tên chủ tài khoản"
            name="account_holder_name"
            value={form.account_holder_name}
            onChange={handleFormChange}
          />
          {errors.account_holder_name && (
            <p className="text-sm text-red-500">{errors.account_holder_name}</p>
          )}

          <span className="flex items-center gap-2">
            <Label htmlFor="is_default" className="cursor-pointer">
              Mặc định
            </Label>
            <Checkbox
              id="is_default"
              name="is_default"
              className="cursor-pointer"
              checked={form.is_default}
              onCheckedChange={(checked: boolean) =>
                setForm({ ...form, is_default: checked })
              }
            />
          </span>

          <DialogFooter className="flex justify-end gap-2">
            {editingAccount && (
              <Button
                variant="destructive"
                size="sm"
                onClick={() => {
                  setOpen(false);
                }}
              >
                Hủy
              </Button>
            )}
            <Button size="sm" onClick={() => handleAction(form)}>
              {editingAccount ? "Lưu" : "Thêm"}
            </Button>
          </DialogFooter>
        </div>
      </DialogContent>
    </Dialog>
  );
}
