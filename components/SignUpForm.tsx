"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import AuthButton from "./AuthButton";
import { signUp } from "@/actions/auth";

const SignUpForm = () => {
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [showPopup, setShowPopup] = useState<boolean>(false);
  const router = useRouter();

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setError(null);

    const formData = new FormData(event.currentTarget);
    const result = await signUp(formData);

    if (result.status === "success") {
      setShowPopup(true);

      setTimeout(() => {
        setShowPopup(false);
        router.push("/login");
      }, 2500);
    } else {
      setError(result.status);
    }

    setLoading(false);
  };

  return (
    <div className="relative">
      {/* ✅ Success Popup */}
      {showPopup && (
        <div className="absolute -top-14 left-0 right-0 bg-green-600 text-white px-4 py-2 rounded-md shadow text-center z-50">
          ✅ Please check your email to confirm your account.
        </div>
      )}

      <form onSubmit={handleSubmit} className="w-full flex flex-col gap-4">
        {/* Username */}
        <div>
          <label
            htmlFor="username"
            className="block text-sm font-medium text-gray-800 dark:text-gray-200"
          >
            Username
          </label>
          <input
            type="text"
            id="username"
            name="username"
            placeholder="Enter username"
            className="mt-1 w-full px-4 py-2 h-10 rounded-md border border-gray-300 bg-white dark:bg-gray-700 text-sm text-gray-800 dark:text-white"
            required
          />
        </div>

        {/* Email */}
        <div>
          <label
            htmlFor="email"
            className="block text-sm font-medium text-gray-800 dark:text-gray-200"
          >
            Email
          </label>
          <input
            type="email"
            id="email"
            name="email"
            placeholder="Enter email"
            className="mt-1 w-full px-4 py-2 h-10 rounded-md border border-gray-300 bg-white dark:bg-gray-700 text-sm text-gray-800 dark:text-white"
            required
          />
        </div>

        {/* Password */}
        <div>
          <label
            htmlFor="password"
            className="block text-sm font-medium text-gray-800 dark:text-gray-200"
          >
            Password
          </label>
          <input
            type="password"
            id="password"
            name="password"
            placeholder="Enter password"
            className="mt-1 w-full px-4 py-2 h-10 rounded-md border border-gray-300 bg-white dark:bg-gray-700 text-sm text-gray-800 dark:text-white"
            required
          />
        </div>

        {/* Submit Button */}
        <div className="mt-4">
          <AuthButton type="Sign up" loading={loading} />
        </div>

        {/* Error Message */}
        {error && <p className="text-red-500 text-sm text-center">{error}</p>}
      </form>
    </div>
  );
};

export default SignUpForm;
