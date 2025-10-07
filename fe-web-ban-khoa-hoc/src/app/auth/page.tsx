"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { FcGoogle } from "react-icons/fc";
import { FaFacebook } from "react-icons/fa";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import authBg from "@/public/gif/auth-bg.gif";
import Spinner from "@/components/ui/spinner";
import useAuthPage from "@/hooks/auth/useAuthPage";

export default function AuthPage() {
  const {
    tab,
    setTab,
    form,
    errors,
    loading,
    handleChange,
    handleTabsChange,
    handleSubmit,
    handleSignInWithGoogle,
    handleSignInWithFacebook,
  } = useAuthPage();

  return (
    <div
      className="min-h-screen flex items-center justify-center p-4 object-cover"
      style={{
        backgroundImage: `url(${authBg.src})`,
      }}
    >
      <div className="w-full max-w-md">
        <Tabs
          defaultValue="login"
          value={tab}
          className="w-full"
          onValueChange={(value) => {
            setTab(value);
            handleTabsChange();
          }}
        >
          <TabsList className="grid w-full grid-cols-2 mb-4 bg-white">
            <TabsTrigger
              value="login"
              className="data-[state=active]:bg-linear-to-r from-[#c2e59c] via-[#86A8E7] to-[#64b3f4] data-[state=active]:text-white"
            >
              Đăng nhập
            </TabsTrigger>
            <TabsTrigger
              value="register"
              className="data-[state=active]:bg-linear-to-r from-[#c2e59c] via-[#86A8E7] to-[#64b3f4] data-[state=active]:text-white"
            >
              Đăng ký
            </TabsTrigger>
          </TabsList>

          <TabsContent value="login">
            <Card className="rounded-2xl shadow-md">
              <CardContent className="p-6">
                <form onSubmit={handleSubmit} className="space-y-3">
                  <h2 className="text-xl font-semibold text-center">
                    Đăng nhập
                  </h2>
                  <div className="space-y-1">
                    <Input
                      type="email"
                      name="email"
                      placeholder="Email"
                      value={form.email}
                      onChange={handleChange}
                    />
                    {errors.email && (
                      <span className="text-sm text-red-500">
                        {errors.email}
                      </span>
                    )}
                  </div>
                  <div className="space-y-1">
                    <Input
                      type="password"
                      name="password"
                      placeholder="Mật khẩu"
                      value={form.password}
                      onChange={handleChange}
                    />
                    {errors.password && (
                      <span className="text-sm text-red-500">
                        {errors.password}
                      </span>
                    )}
                  </div>
                  <Button
                    className="w-full bg-linear-to-r from-[#c2e59c] via-[#86A8E7] to-[#64b3f4] hover:opacity-80"
                    data-action="login"
                    onClick={handleSubmit}
                    disabled={loading}
                  >
                    {loading && <Spinner />}
                    Đăng nhập
                  </Button>
                </form>
                <div className="flex items-center justify-between gap-4 mt-4">
                  <Button
                    variant="outline"
                    className="flex-1"
                    onClick={handleSignInWithGoogle}
                  >
                    <FcGoogle /> Google
                  </Button>
                  <Button
                    variant="outline"
                    className="flex-1 text-blue-600 hover:text-blue-500"
                    onClick={handleSignInWithFacebook}
                  >
                    <FaFacebook /> Facebook
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="register">
            <Card className="rounded-2xl shadow-md">
              <CardContent className="p-6">
                <form className="space-y-3">
                  <h2 className="text-xl font-semibold text-center">Đăng ký</h2>
                  <div className="space-y-1">
                    <Input
                      type="email"
                      name="email"
                      placeholder="Email"
                      onChange={handleChange}
                    />
                    {errors.email && (
                      <span className="text-sm text-red-500">
                        {errors.email}
                      </span>
                    )}
                  </div>
                  <div className="space-y-1">
                    <Input
                      type="password"
                      name="password"
                      placeholder="Mật khẩu"
                      onChange={handleChange}
                    />
                    {errors.password && (
                      <span className="text-sm text-red-500">
                        {errors.password}
                      </span>
                    )}
                  </div>
                  <div className="space-y-1">
                    <Input
                      type="password"
                      name="confirmPassword"
                      placeholder="Xác nhận mật khẩu"
                      onChange={handleChange}
                    />
                    {errors.confirmPassword && (
                      <span className="text-sm text-red-500">
                        {errors.confirmPassword}
                      </span>
                    )}
                  </div>
                  <Button
                    className="w-full bg-linear-to-r from-[#c2e59c] via-[#86A8E7] to-[#64b3f4] hover:opacity-80"
                    data-action="register"
                    onClick={handleSubmit}
                    disabled={loading}
                  >
                    {loading && <Spinner />}
                    Đăng ký
                  </Button>
                </form>
                <div className="flex items-center justify-between gap-4 mt-4">
                  <Button
                    variant="outline"
                    className="flex-1"
                    onClick={handleSignInWithGoogle}
                  >
                    <FcGoogle /> Google
                  </Button>
                  <Button
                    variant="outline"
                    className="flex-1 text-blue-600 hover:text-blue-500"
                    onClick={handleSignInWithFacebook}
                  >
                    <FaFacebook /> Facebook
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
