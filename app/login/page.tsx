import Image from "next/image";
import Link from "next/link";

export default function LoginPage() {
  return (
    <div
      className="min-h-screen flex"
      style={{
        background:
          "linear-gradient(to right, rgba(215, 255, 160, 0.3) 0%, rgba(232, 240, 221, 0.4) 50%, #F2F2F2 100%)",
      }}
    >
      {/* Left Section - Marketing Content */}
      <div className="flex-1 flex flex-col justify-between p-12">
        {/* Logo Text */}
        <div>
          <h1 className="font-rflex font-semibold text-2xl text-black mb-12">
            CopeTract
          </h1>
        </div>

        {/* Main Content */}
        <div className="max-w-2xl">
          <h1 className="font-rflex font-bold text-5xl md:text-6xl text-black mb-6">
            Spend{" "}
            <span className="bg-green-500 text-white px-3 py-1 rounded">
              51% less time
            </span>{" "}
            onboarding global employees
          </h1>
          <p className="font-rflex font-normal text-xl text-black mb-8">
            Let us handle global HR for you—including hiring, compliance,
            onboarding, invoicing, payments and more.
          </p>
          <p className="font-rflex font-semibold text-lg text-black">
            Used by 25,000+ companies
          </p>
        </div>

        {/* Bottom spacing */}
        <div></div>
      </div>

      {/* Right Section - Sign In Form */}
      <div className="flex-1 flex items-center justify-center p-12">
        <div className="bg-white rounded-2xl p-8 w-full max-w-md shadow-lg">
          {/* Sign In Title */}
          <h2 className="font-rflex font-bold text-3xl text-black mb-8">
            Sign In
          </h2>

          {/* Email Input */}
          <div className="mb-4">
            <input
              type="email"
              placeholder="Email"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg font-rflex font-normal text-base focus:outline-none focus:border-black"
            />
          </div>

          {/* Password Input */}
          <div className="mb-2">
            <div className="relative">
              <input
                type="password"
                placeholder="Password"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg font-rflex font-normal text-base focus:outline-none focus:border-black pr-12"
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

          {/* Forgot Password */}
          <div className="mb-6 text-right">
            <Link
              href="/forgot-password"
              className="font-rflex font-normal text-sm text-black hover:opacity-80"
            >
              Forgot password?
            </Link>
          </div>

          {/* Sign In Button */}
          <button className="w-full bg-green-500 text-white font-rflex font-semibold text-base py-3 rounded-lg hover:bg-green-600 transition-colors mb-6">
            Sign In
          </button>

          {/* Divider */}
          <div className="flex items-center mb-6">
            <div className="flex-1 border-t border-gray-300"></div>
            <span className="px-4 font-rflex font-normal text-sm text-gray-500">
              or
            </span>
            <div className="flex-1 border-t border-gray-300"></div>
          </div>

          {/* Social Login Buttons */}
          <div className="space-y-3">
            <button className="w-full border border-gray-300 rounded-lg py-3 px-4 flex items-center justify-center gap-3 hover:bg-gray-50 transition-colors">
              <Image
                src="/google.svg"
                alt="Google"
                width={20}
                height={20}
                className="w-5 h-5"
              />
              <span className="font-rflex font-normal text-base text-black">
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
              <span className="font-rflex font-normal text-base text-black">
                Continue with Apple
              </span>
            </button>
          </div>

          {/* Bottom Text */}
          <p className="mt-6 text-center font-rflex font-normal text-sm text-black">
            Don&apos;t have an account?{" "}
            <Link
              href="/demo"
              className="text-green-500 hover:underline font-semibold"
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

