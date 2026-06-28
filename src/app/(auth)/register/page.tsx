"use client";

import { useEffect } from "react";
import { Typography } from "antd";
import { useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { RegisterForm } from "@/components/forms/RegisterForm/RegisterForm";
import { APP_ROUTES } from "@/lib/constants/appConstants";
import type { RegisterSchemaValues } from "@/lib/utils/validators";
import { registerRequest } from "@/store/modules/auth/authSlice";
import { selectIsAuthenticated, selectAuthLoading } from "@/store/modules/auth/authSelectors";
import type { AppDispatch } from "@/store";

export default function RegisterPage() {
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const isLoading = useSelector(selectAuthLoading);

  useEffect(() => {
    if (isAuthenticated) {
      router.replace(APP_ROUTES.dashboard);
    }
  }, [isAuthenticated, router]);

  const handleSubmit = (values: RegisterSchemaValues) => {
    dispatch(registerRequest({ email: values.email, password: values.password }));
  };

  return (
    <div className="min-h-screen flex w-full bg-white selection:bg-zinc-900 selection:text-white">
      {/* Visual Section - Left Side */}
      <div className="hidden lg:flex w-1/2 relative bg-zinc-950 flex-col justify-between p-12 lg:p-24 overflow-hidden">
        <div
          className="absolute inset-0 z-0 opacity-20"
          style={{ backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)", backgroundSize: "32px 32px" }}
        />

        <div className="relative z-10 flex items-center gap-3">
          <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center shadow-lg">
            <div className="w-4 h-4 bg-zinc-950 rounded-sm" />
          </div>
          <span className="text-white font-bold text-xl tracking-tight">Admin Platform</span>
        </div>

        <div className="relative z-10">
          <h1 className="text-5xl lg:text-7xl font-bold text-white tracking-tighter leading-[1.05] mb-6">
            Join the<br />platform.
          </h1>
          <p className="text-xl text-zinc-400 font-light max-w-md leading-relaxed">
            Create your account to start managing your team, infrastructure, and analytics from one place.
          </p>
        </div>

        <div className="relative z-10 text-zinc-500 text-sm font-medium">
          © {new Date().getFullYear()} Admin Platform Inc.
        </div>
      </div>

      {/* Form Section - Right Side */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12 lg:p-24 relative bg-white">
        <div className="w-full max-w-[420px] space-y-8 relative z-10">

          {/* Mobile Logo */}
          <div className="lg:hidden flex items-center gap-3 mb-10">
            <div className="w-8 h-8 bg-zinc-950 rounded-lg flex items-center justify-center shadow-lg">
              <div className="w-4 h-4 bg-white rounded-sm" />
            </div>
            <span className="text-zinc-950 font-bold text-xl tracking-tight">Admin Platform</span>
          </div>

          <div className="text-left mb-8">
            <Typography.Title level={2} className="mb-2! font-bold! text-zinc-950! text-3xl! tracking-tight">
              Create an account
            </Typography.Title>
            <Typography.Text className="text-zinc-500 text-base">
              Fill in the details below to get started.
            </Typography.Text>
          </div>

          <div className="mt-8">
            <RegisterForm onSubmit={handleSubmit} isLoading={isLoading} />
          </div>

          <div className="mt-8 text-center text-sm text-zinc-500">
            Already have an account?{" "}
            <a
              href={APP_ROUTES.login}
              className="font-semibold text-zinc-950 hover:text-zinc-700 transition-colors hover:underline underline-offset-4"
            >
              Sign in
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
