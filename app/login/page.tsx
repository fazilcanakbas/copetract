import Image from "next/image";
import Link from "next/link";
import { Percent } from "lucide-react";

export default function LoginPage() {
  return (
    <div
      className="min-h-screen flex"
      style={{
        background:
          "linear-gradient(to right, rgba(215, 255, 160, 0.4) 0%, rgba(232, 240, 221, 0.3) 50%, rgba(248, 248, 248, 0.2) 80%, white 100%)",
      }}
    >
      {/* Left Section - Marketing Content */}
      <div className="flex-1 flex flex-col p-8">
        {/* Logo Text - Top Left */}
        <div className="mb-12">
          <h1 className="font-rflex font-bold text-[34px] text-black">
            copetract
          </h1>
        </div>

        {/* Main Content - Centered Vertically */}
        <div className="flex-1 flex flex-col justify-center items-center mx-auto">
          <div className="max-w-lg mb-4">
            <h1 className="font-rflex font-bold text-4xl text-black leading-tight text-center">
              Spend{" "}
              <span
                className="bg-[#00BD68] text-white px-3 py-1.5 inline-block"
                style={{
                  clipPath: "polygon(0 0, calc(100% - 15px) 0, 100% 15px, 100% 100%, 15px 100%, 0 calc(100% - 15px))",
                }}
              >
                <span className="whitespace-nowrap flex items-center">
                  51<Percent className="w-8 h-8 mx-0.5" />{" "}
                  <span className="ml-1">less time</span>
                </span>
              </span>{" "}
              onboarding global employees
            </h1>
          </div>
          <div className="max-w-lg mb-8">
            <p className="font-rflex font-normal text-lg text-black leading-relaxed text-center">
              Let us handle global HR for you—including hiring, compliance,
              onboarding, invoicing, payments and more.
            </p>
          </div>
          <div className="border-t border-gray-300 w-full pt-4">
            <p className="font-rflex font-normal text-base text-gray-600 text-center">
              Used by 25,000+ companies
            </p>
          </div>
        </div>
      </div>

      {/* Right Section - Sign In Form */}
      <div className="flex-1 flex items-center justify-center p-12">
        <div className="bg-white rounded-2xl p-10 w-full max-w-md shadow-xl">
          {/* Sign In Title */}
          <h2 className="font-rflex font-bold text-3xl text-black mb-8">
            Sign In
          </h2>

          {/* Email Input */}
          <div className="mb-4">
            <input
              type="email"
              placeholder="Email"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg font-rflex font-normal text-base text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
          </div>

          {/* Password Input */}
          <div className="mb-6">
            {/* Forgot password link - above password field, right aligned */}
            <div className="flex justify-end mb-2">
              <Link
                href="/forgot-password"
                className="text-[14px] font-rflex font-normal text-green-500 hover:underline"
              >
                Forgot password?
              </Link>
            </div>
            <div className="relative">
              <input
                type="password"
                placeholder="Password"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg font-rflex font-normal text-base text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent pr-12"
              />
              <button
                type="button"
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-black"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M10 4C4 4 1 10 1 10C1 10 4 16 10 16C16 16 19 10 19 10C19 10 16 4 10 4ZM10 14C7.79 14 6 12.21 6 10C6 7.79 7.79 6 10 6C12.21 6 14 7.79 14 10C14 12.21 12.21 14 10 14ZM10 8C8.9 8 8 8.9 8 10C8 11.1 8.9 12 10 12C11.1 12 12 11.1 12 10C12 8.9 11.1 8 10 8Z"
                    fill="currentColor"
                  />
                </svg>
              </button>
            </div>
          </div>

          {/* Sign In Button */}
          <button className="w-full bg-green-500 text-white font-rflex font-bold text-base py-3 rounded-lg hover:bg-green-600 transition-colors mb-6">
            Sign In
          </button>

          {/* Divider */}
          <div className="flex items-center mb-6">
            <div className="flex-1 border-t border-gray-300"></div>
            <span className="px-4 font-rflex font-bold text-sm text-black">
              or
            </span>
            <div className="flex-1 border-t border-gray-300"></div>
          </div>

          {/* Social Login Buttons */}
          <div className="space-y-3 mb-6">
            <button className="w-full border border-gray-300 rounded-lg py-3 px-4 flex items-center justify-center gap-3 hover:bg-gray-50 transition-colors">
              <Image
                src="/google.svg"
                alt="Google"
                width={20}
                height={20}
                className="w-5 h-5"
              />
              <span className="font-rflex font-normal text-lg text-black">
                Sign in with Google
              </span>
            </button>
            <button className="w-full border border-gray-300 rounded-lg py-3 px-4 flex items-center justify-center gap-3 hover:bg-gray-50 transition-colors">
              <Image
                src="/apple.svg"
                alt="Apple"
                width={20}
                height={20}
                className="w-5 h-5"
              />
              <span className="font-rflex font-normal text-lg text-black">
                Continue with Apple
              </span>
            </button>
          </div>

          {/* Bottom Text */}
          <p className="text-center font-rflex font-bold text-sm text-black">
            Don&apos;t have an account?{" "}
            <Link
              href="/demo"
              className="text-green-500 underline font-bold"
            >
              Book a demo
            </Link>{" "}
            to try CopeTract!
          </p>
        </div>
      </div>
    </div>
  );
}
