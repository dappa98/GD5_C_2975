"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import Link from "next/link";
import AuthFormWrapper from '@/components/AuthFormWrapper';
import SocialAuth from '@/components/SocialAuth';
import { toast } from "react-toastify";

type RegisterFormData = {
  username: string;
  email: string;
  nomorTelp: string;
  password: string;
  confirmPassword: string;
};

const generateCaptcha = () => {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  let result = "";
  for (let i = 0; i < 6; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
};

const RegisterPage = () => {
  const router = useRouter();
  const { register, handleSubmit, watch, formState: { errors } } = useForm<RegisterFormData>();

  // ✅ FIX HYDRATION
  const [captcha, setCaptcha] = useState("");
  const [captchaInput, setCaptchaInput] = useState("");

  const [strength, setStrength] = useState(0);
  const [confirmStrength, setConfirmStrength] = useState(0);

  const password = watch("password", "");
  const confirmPassword = watch("confirmPassword", "");

  useEffect(() => {
    setCaptcha(generateCaptcha());
  }, []);

  // PASSWORD STRENGTH
  useEffect(() => {
    const value = Math.min(
      (password.length > 7 ? 25 : 0) +
      (/[A-Z]/.test(password) ? 25 : 0) +
      (/[0-9]/.test(password) ? 25 : 0) +
      (/[^A-Za-z0-9]/.test(password) ? 25 : 0),
      100
    );
    setStrength(value);
  }, [password]);

  // CONFIRM STRENGTH
  useEffect(() => {
    const value = Math.min(
      (confirmPassword.length > 7 ? 25 : 0) +
      (/[A-Z]/.test(confirmPassword) ? 25 : 0) +
      (/[0-9]/.test(confirmPassword) ? 25 : 0) +
      (/[^A-Za-z0-9]/.test(confirmPassword) ? 25 : 0),
      100
    );
    setConfirmStrength(value);
  }, [confirmPassword]);

  const onSubmit = (data: RegisterFormData) => {
    if (data.password !== data.confirmPassword) {
      toast.error("Konfirmasi password tidak cocok.", { theme: "dark" });
      return;
    }

    if (captchaInput !== captcha) {
      toast.error("Captcha tidak valid.", { theme: "dark" });
      setCaptcha(generateCaptcha());
      return;
    }

    toast.success("Register Berhasil!", {
      theme: "dark",
      position: "top-right"
    });

    router.push("/auth/login");
  };

  return (
    <AuthFormWrapper title="Register">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 w-full">

        {/* USERNAME */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700">
            Username (max 8 karakter)
          </label>
          <input
            {...register("username", { required: "Username wajib diisi" })}
            className={`w-full px-4 py-2.5 rounded-lg border ${
              errors.username ? "border-red-500" : "border-gray-300"
            }`}
            placeholder="Masukkan username"
          />
          {errors.username && (
            <p className="text-red-600 text-sm italic mt-1">
              {errors.username.message}
            </p>
          )}
        </div>

        {/* EMAIL */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700">Email</label>
          <input
            type="text"
            {...register("email", { required: "Email wajib diisi" })}
            className={`w-full px-4 py-2.5 rounded-lg border ${
              errors.email ? "border-red-500" : "border-gray-300"
            }`}
            placeholder="Masukkan email"
          />
          {errors.email && (
            <p className="text-red-600 text-sm italic mt-1">
              {errors.email.message}
            </p>
          )}
        </div>

        {/* NOMOR TELP */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700">
            Nomor Telepon
          </label>
          <input
            type="text"
            {...register("nomorTelp", { required: "Nomor telepon wajib diisi" })}
            onInput={(e) => {
              e.currentTarget.value = e.currentTarget.value.replace(/[^0-9]/g, "");
            }}
            className={`w-full px-4 py-2.5 rounded-lg border ${
              errors.nomorTelp ? "border-red-500" : "border-gray-300"
            }`}
            placeholder="Masukkan nomor telepon"
          />
          {errors.nomorTelp && (
            <p className="text-red-600 text-sm italic mt-1">
              {errors.nomorTelp.message}
            </p>
          )}
        </div>

        {/* PASSWORD */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700">Password</label>
          <input
            type="password"
            {...register("password", { required: "Password wajib diisi" })}
            className={`w-full px-4 py-2.5 rounded-lg border ${
              errors.password ? "border-red-500" : "border-gray-300"
            }`}
            placeholder="Masukkan password"
          />

          {password.length > 0 && (
            <>
              <div className="w-full h-2 bg-gray-200 rounded mt-2">
                <div
                  className="h-2 rounded transition-all"
                  style={{
                    width: `${strength}%`,
                    backgroundColor:
                      strength < 50 ? "red" : strength < 75 ? "orange" : "green",
                  }}
                />
              </div>
              <p className="text-sm text-gray-600">Strength: {strength}%</p>
            </>
          )}
        </div>

        {/* CONFIRM PASSWORD */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700">
            Konfirmasi Password
          </label>
          <input
            type="password"
            {...register("confirmPassword", { required: "Konfirmasi password wajib diisi" })}
            className={`w-full px-4 py-2.5 rounded-lg border ${
              errors.confirmPassword ? "border-red-500" : "border-gray-300"
            }`}
            placeholder="Masukkan ulang password"
          />

          {confirmPassword.length > 0 && (
            <>
              <div className="w-full h-2 bg-gray-200 rounded mt-2">
                <div
                  className="h-2 rounded transition-all"
                  style={{
                    width: `${confirmStrength}%`,
                    backgroundColor:
                      confirmPassword !== password
                        ? "red"
                        : confirmStrength < 50
                        ? "orange"
                        : "green",
                  }}
                />
              </div>
              <p className="text-sm text-gray-600">
                Strength: {confirmStrength}%
              </p>
            </>
          )}

          {errors.confirmPassword && (
            <p className="text-red-600 text-sm italic mt-1">
              {errors.confirmPassword.message}
            </p>
          )}
        </div>

        {/* CAPTCHA */}
        <div className="space-y-2">
          <div className="flex items-center space-x-3">
            <span className="text-sm font-medium text-gray-700">
              Captcha:
            </span>

            <span className="font-mono text-lg font-bold text-gray-800 bg-gray-100 px-3 py-1.5 rounded">
              {captcha || "------"}
            </span>

            <button
              type="button"
              onClick={() => setCaptcha(generateCaptcha())}
              className="text-blue-500 hover:text-blue-700 text-lg"
            >
              🔄
            </button>
          </div>

          <input
            type="text"
            value={captchaInput}
            onChange={(e) => setCaptchaInput(e.target.value)}
            className="w-full px-4 py-2.5 rounded-lg border border-gray-300"
            placeholder="Masukkan captcha"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 px-4 rounded-lg"
        >
          Register
        </button>

        <SocialAuth />

        <p className="mt-6 text-center text-sm text-gray-600">
          Sudah punya akun?{" "}
          <Link href="/auth/login" className="text-blue-600 hover:text-blue-800 font-semibold">
            Login
          </Link>
        </p>

      </form>
    </AuthFormWrapper>
  );
};

export default RegisterPage;