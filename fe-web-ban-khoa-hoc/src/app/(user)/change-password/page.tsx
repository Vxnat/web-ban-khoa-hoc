"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import { Toaster } from "sonner";
import Spinner from "@/components/ui/spinner";
import { withAuth } from "@/components/hoc/withAuth";
import useChangePasswordPage from "@/hooks/change-password/useChangePasswordPage";

function ChangePasswordPage() {
  const { form, errors, loading, handleFormChange, handleSubmit } =
    useChangePasswordPage();
  return (
    <div className="max-w-md md:mx-auto px-4 py-8 space-y-6 border border-gray-200 shadow mt-4 mx-4 rounded-lg">
      <Toaster position="top-right" />
      <h2 className="text-xl font-semibold text-center">Đổi mật khẩu</h2>

      <div className="space-y-4">
        <div className="space-y-1">
          <Label>Mật khẩu hiện tại</Label>
          <Input
            type="password"
            name="currentPassword"
            value={form.currentPassword}
            onChange={handleFormChange}
          />
          {errors.currentPassword && (
            <p className="text-red-500 text-sm">{errors.currentPassword}</p>
          )}
        </div>

        <div className="space-y-1">
          <Label>Mật khẩu mới</Label>
          <Input
            type="password"
            name="newPassword"
            value={form.newPassword}
            onChange={handleFormChange}
          />
          {errors.newPassword && (
            <p className="text-red-500 text-sm">{errors.newPassword}</p>
          )}
        </div>

        <div className="space-y-1">
          <Label>Xác nhận mật khẩu</Label>
          <Input
            type="password"
            name="confirmPassword"
            value={form.confirmPassword}
            onChange={handleFormChange}
          />
          {errors.confirmPassword && (
            <p className="text-red-500 text-sm">{errors.confirmPassword}</p>
          )}
        </div>
      </div>

      <Button
        className="w-full bg-linear-to-r from-[#50C9C3] to-[#96DEDA] hover:opacity-80"
        onClick={handleSubmit}
        disabled={loading}
      >
        {loading && <Spinner />}
        Xác nhận
      </Button>

      <div className="flex justify-center gap-4 pt-4 text-sm text-green-500/50">
        <Link href="/profile">Hồ sơ cá nhân</Link>
        <span>|</span>
        <Link href="/">Trang chủ</Link>
      </div>
    </div>
  );
}

export default withAuth(ChangePasswordPage);
