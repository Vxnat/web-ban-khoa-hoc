"use client";
import React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Pencil } from "lucide-react";
import Image from "next/image";
import avatarImg from "@/public/img/user.avif";
import { DatePickerInput } from "@/components/ui/date/DatePickerInput";
import { useRouter } from "next/navigation";
import { withAuth } from "@/components/hoc/withAuth";
import Spinner from "@/components/ui/spinner";
import useProfilePage from "@/hooks/profile/useProfilePage";
import SkeletonUserProfile from "@/components/ui/skeleton/user/skeleton-user-profile";

function UserProfile() {
  const router = useRouter();

  const {
    form,
    setForm,
    avatar,
    loading,
    isLoadingUser,
    errors,
    handleFormChange,
    handleSubmit,
    authUser,
  } = useProfilePage();

  if (isLoadingUser) return <SkeletonUserProfile />;

  return (
    <div className="max-w-2xl md:mx-auto px-4 py-8 space-y-6 border border-gray-200 shadow mt-4 mx-4 rounded-lg">
      {/* Avatar Section */}
      <div className="relative w-32 h-32 mx-auto">
        <Image
          src={avatar ?? avatarImg}
          alt="Avatar"
          className="rounded-full object-cover"
          fill
        />
        <div className="absolute bottom-1 right-1 bg-white p-1 rounded-full shadow">
          <Input
            type="file"
            accept="image/*"
            id="avatar"
            className="hidden"
            name="avatar_url"
            onChange={handleFormChange}
          ></Input>
          <Label htmlFor="avatar" className="cursor-pointer">
            <Pencil className="w-4 h-4 text-gray-600" />
          </Label>
        </div>
        {errors.avatar_url && (
          <p className="absolute bottom-[-40px] text-red-500 text-sm">
            {errors.avatar_url}
          </p>
        )}
      </div>

      {/* Info Form */}
      <div className="space-y-4">
        <div className="space-y-1">
          <Label>Họ tên</Label>
          <Input value={form.name} name="name" onChange={handleFormChange} />
          {errors.name && <p className="text-red-500 text-sm">{errors.name}</p>}
        </div>

        <div className="space-y-1">
          <Label>Email</Label>
          <Input value={form.email} disabled />
        </div>

        <div className="space-y-1">
          <Label>Ngày sinh</Label>
          <DatePickerInput
            value={typeof form.dob === "string" ? new Date(form.dob) : form.dob}
            onChange={(dob: Date | null) => setForm({ ...form, dob })}
          />
          {errors.dob && <p className="text-red-500 text-sm">{errors.dob}</p>}
        </div>

        <div className="space-y-1">
          <Label>Giới tính</Label>
          <RadioGroup
            value={form.gender}
            name="gender"
            onValueChange={(gender) =>
              setForm({ ...form, gender: gender as "male" | "female" })
            }
            className="flex gap-4 mt-2"
          >
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="male" id="male" />
              <Label htmlFor="male" className="cursor-pointer">
                Nam
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="female" id="female" />
              <Label htmlFor="female" className="cursor-pointer">
                Nữ
              </Label>
            </div>
          </RadioGroup>
          {errors.gender && (
            <p className="text-red-500 text-sm">{errors.gender}</p>
          )}
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-4 pt-4">
        <Button
          variant="default"
          className="bg-linear-to-r from-[#2BC0E4] to-[#93F9B9] text-white hover:opacity-80"
          onClick={handleSubmit}
          disabled={loading}
        >
          {loading && <Spinner />}
          Cập nhật
        </Button>
        {authUser?.provider === "password" && (
          <Button
            variant="link"
            onClick={() => router.push("/change-password")}
            className="text-[#2be4b6]"
          >
            Đổi mật khẩu
          </Button>
        )}
      </div>
    </div>
  );
}

export default withAuth(UserProfile);
