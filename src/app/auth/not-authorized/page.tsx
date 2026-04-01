"use client";

import { useRouter } from "next/navigation";

export default function NotAuthorizedPage() {
  const router = useRouter();

  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="bg-white p-6 rounded-2xl shadow-lg text-center w-[300px]">

        {/* IMAGE */}
        <img
          src="/images/unauthorized.jpg"
          alt="Unauthorized"
          className="w-full h-32 object-cover rounded-lg mb-4"
        />

        {/* TEXT */}
        <h1 className="text-lg font-semibold text-gray-800">
          ❌ Anda belum login
        </h1>

        <p className="text-sm text-gray-500 mb-4">
          Silakan login terlebih dahulu
        </p>

        {/* BUTTON */}
        <button
          onClick={() => router.push("/auth/login")}
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg"
        >
          ⬅ Kembali
        </button>

      </div>
    </div>
  );
}