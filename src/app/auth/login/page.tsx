"use client";

import { useState, useEffect } from "react"; // ✅ TAMBAH useEffect
import { useRouter } from "next/navigation";
import AuthFormWrapper from '@/components/AuthFormWrapper';
import SocialAuth from '@/components/SocialAuth';
import Link from "next/link";
import { toast } from "react-toastify";

interface LoginFormData {
  email: string;
  password: string;
  captchaInput: string;
  rememberMe?: boolean;
}

interface ErrorObject {
  email?: string;
  password?: string;
  captcha?: string;
}

const generateCaptcha = () => {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  let result = "";
  for (let i = 0; i < 6; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
};

const VALID_EMAIL = "2975@gmail.com";
const VALID_PASSWORD = "241712975";

const LoginPage = () => {
  // ❌ sebelumnya generate langsung → bikin hydration error
  // const [captcha, setCaptcha] = useState(generateCaptcha());

  // ✅ FIX
  const [captcha, setCaptcha] = useState("");

  const router = useRouter();

  const [formData, setFormData] = useState<LoginFormData>({
    email: "",
    password: "",
    captchaInput: "",
    rememberMe: false,
  });

  const [errors, setErrors] = useState<ErrorObject>({});
  const [attempt, setAttempt] = useState(3);
  const [showPassword, setShowPassword] = useState(false);

  // ✅ GENERATE CAPTCHA DI CLIENT (AMAN)
  useEffect(() => {
    setCaptcha(generateCaptcha());
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: undefined,
    }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (attempt === 0) return;

    const newErrors: ErrorObject = {};

    if (!formData.email.trim()) {
      newErrors.email = "Email tidak boleh kosong";
    } else if (formData.email !== VALID_EMAIL) {
      newErrors.email =
        "Email harus sesuai dengan format npm kalian (cth. 2975@gmail.com)";
    }

    if (!formData.password.trim()) {
      newErrors.password = "Password tidak boleh kosong";
    } else if (formData.password !== VALID_PASSWORD) {
      newErrors.password =
        "Password harus sesuai dengan format npm kalian (cth. 241712975)";
    }

    if (!formData.captchaInput.trim()) {
      newErrors.captcha = "Captcha belum diisi";
    } else if (formData.captchaInput !== captcha) {
      newErrors.captcha = "Captcha tidak valid";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      const newAttempt = Math.max(attempt - 1, 0);
      setAttempt(newAttempt);

      if (newAttempt > 0) {
        toast.error(`Login Gagal! Sisa kesempatan: ${newAttempt}`, {
          theme: "dark",
          position: "top-right",
        });
      } else {
        toast.error("Kesempatan login habis!", {
          theme: "dark",
          position: "top-right",
        });
      }

      return;
    }

    toast.success("Login Berhasil!", {
      theme: "dark",
      position: "top-right",
    });

    localStorage.setItem("isLogin", "true");
    router.push("/home");
  };

  return (
    <AuthFormWrapper title="Login">

      <p className="text-center text-sm text-gray-600 mb-2">
        Sisa kesempatan: {attempt}
      </p>

      <form onSubmit={handleSubmit} className="space-y-5 w-full">

        {/* EMAIL */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700">Email</label>
          <input
            type="text"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Masukkan email"
            className={`w-full px-4 py-2.5 rounded-lg border ${
              errors.email ? "border-red-500" : "border-gray-300"
            }`}
          />
          {errors.email && (
            <p className="text-red-600 text-sm italic mt-1">
              {errors.email}
            </p>
          )}
        </div>

        {/* PASSWORD */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700">
            Password
          </label>

          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Masukkan password"
              className={`w-full px-4 py-2.5 pr-10 rounded-lg border ${
                errors.password ? "border-red-500" : "border-gray-300"
              }`}
            />

            {/* 👁 ICON */}
            <span
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 cursor-pointer text-gray-500"
            >
            </span>
          </div>

          {errors.password && (
            <p className="text-red-600 text-sm italic mt-1">
              {errors.password}
            </p>
          )}
        </div>

        {/* REMEMBER */}
        <div className="flex items-center justify-between mt-2">
          <label className="flex items-center text-sm text-gray-700">
            <input
              type="checkbox"
              name="rememberMe"
              checked={formData.rememberMe || false}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  rememberMe: e.target.checked,
                }))
              }
              className="mr-2 h-4 w-4 rounded border-gray-300"
            />
            Ingat Saya
          </label>

          <Link
            href="/auth/forgot-password"
            className="text-blue-600 hover:text-blue-800 text-sm font-semibold"
          >
            Forgot Password?
          </Link>
        </div>

        {/* CAPTCHA */}
        <div className="space-y-2">
          <div className="flex items-center space-x-3">
            <span className="text-sm font-medium text-gray-700">
              Captcha:
            </span>

            <span className="font-mono text-lg font-bold text-gray-800 bg-gray-100 px-3 py-1.5 rounded">
              {captcha || "------"} {/* ✅ anti hydration */}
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
            name="captchaInput"
            value={formData.captchaInput}
            onChange={handleChange}
            className={`w-full px-4 py-2.5 rounded-lg border ${
              errors.captcha ? "border-red-500" : "border-gray-300"
            }`}
            placeholder="Masukkan captcha"
          />

          {errors.captcha && (
            <p className="text-red-600 text-sm italic mt-1">
              {errors.captcha}
            </p>
          )}
        </div>

        {/* BUTTON */}
        <button
          type="submit"
          disabled={attempt === 0}
          className={`w-full py-2.5 px-4 rounded-lg font-semibold text-white ${
            attempt === 0
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-blue-600 hover:bg-blue-700"
          }`}
        >
          Sign In
        </button>

        <button
          type="button"
          onClick={() => {
            setAttempt(3);
            toast.success("Kesempatan login direset!", {
              theme: "dark",
              position: "top-right",
            });
          }}
          disabled={attempt !== 0}
          className={`w-full py-2.5 px-4 rounded-lg font-semibold mt-2 ${
            attempt === 0
              ? "bg-green-500 hover:bg-green-600 text-white"
              : "bg-gray-300 text-gray-500 cursor-not-allowed"
          }`}
        >
          Reset Kesempatan
        </button>

        <SocialAuth />

        <p className="mt-6 text-center text-sm text-gray-600">
          Tidak punya akun?{" "}
          <Link
            href="/auth/register"
            className="text-blue-600 hover:text-blue-800 font-semibold"
          >
            Daftar
          </Link>
        </p>

      </form>
    </AuthFormWrapper>
  );
};

export default LoginPage;