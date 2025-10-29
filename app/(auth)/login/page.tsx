import LoginForm from "@/components/LoginForm";
import LoginGithub from "@/components/LoginGithub";
import Link from "next/link";

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#fdfaf6] px-4">
      <section className="bg-white border border-[#d6ccc2] shadow-xl rounded-2xl p-8 w-full max-w-md">
        <h1 className="text-4xl font-bold text-center text-[#5d3a00] mb-8">
          Sign In
        </h1>

        <LoginForm />

        <div className="my-4">
          <div className="w-full border-t border-[#d6ccc2] relative text-center">
            <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-white px-2 text-sm text-gray-500">
              OR
            </span>
          </div>
        </div>

        <LoginGithub />

        <div className="mt-6 text-sm text-center text-gray-700">
          <p>
            Don&apos;t have an account?
            <Link href="/register" className="text-[#5d3a00] font-semibold ml-1 hover:underline">
              Sign Up
            </Link>
          </p>
          <p className="mt-2">
            Forgot your password?
            <Link href="/forgot-password" className="text-[#5d3a00] font-semibold ml-1 hover:underline">
              Reset Password
            </Link>
          </p>
        </div>
      </section>
    </div>
  );
}