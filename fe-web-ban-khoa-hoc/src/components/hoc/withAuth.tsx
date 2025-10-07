"use client";

import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useUserStore } from "@/stores/useUserStore";
import Spinner from "../ui/spinner";

type WithAuthOptions = {
  allowedRoles?: string[]; // Roles được phép truy cập
};

export function withAuth<P>(
  WrappedComponent: React.ComponentType<P>,
  options: WithAuthOptions = {}
) {
  return function ProtectedComponent(props: React.PropsWithChildren<P>) {
    const router = useRouter();
    const isAuthReady = useUserStore((state) => state.isAuthReady);
    const isAuthenticated = useUserStore((state) => state.token !== null);
    const userRole = useUserStore((state) => state.user?.role);

    useEffect(() => {
      if (isAuthReady && !isAuthenticated) {
        router.replace("/auth");
      }
    }, [isAuthenticated, isAuthReady, router]);

    if (!isAuthReady) {
      return (
        <div className="fixed inset-0 z-50 bg-gray-50/80 flex items-center justify-center">
          <Spinner center={true} />
        </div>
      );
    }

    if (options.allowedRoles && !options.allowedRoles.includes(userRole!)) {
      return null;
    }

    return isAuthenticated ? <WrappedComponent {...props} /> : null;
  };
}
