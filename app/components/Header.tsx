import Image from "next/image";
import Link from "next/link";

const navLinkStyle =
  "font-poppins font-semibold text-base leading-[100%] tracking-[1%] text-black hover:opacity-80 transition-opacity h-[30px] flex items-center ";
const navLinkStyleWithOpacity =
  "font-poppins font-semibold text-base leading-[100%] tracking-[1%] text-black/74 hover:opacity-80 transition-opacity h-[30px] flex items-center";

export default function Header() {
  return (
    <header className="relative flex items-center justify-between px-[54px] py-4 pt-[28px] opacity-[100%]" style={{ backgroundColor: "#F2F2F2" }}>
      {/* Left Navigation Menu */}
      <nav className="flex items-center gap-[34px] h-[30px]">
        <Link href="/product" className={navLinkStyle}>
          Product
        </Link>
        <Link href="/pricing" className={navLinkStyle}>
          Pricing
        </Link>
        <Link href="/solutions" className={navLinkStyle}>
          Solutions
        </Link>
        <Link href="/company" className={navLinkStyle}>
          Company
        </Link>
      </nav>

      {/* Center Logo */}
      <div className="absolute left-1/2 transform -translate-x-1/2">
        <Image
          src="/copetrackt-siyah.png"
          alt="CopeTract Logo"
          width={216}
          height={59}
          priority
          className="h-auto"
        />
      </div>

      {/* Right Action Links */}
      <div className="flex items-center gap-4 ml-auto h-[30px]">
        <Link href="/demo" className={navLinkStyle}>
          Request a demo
        </Link>
        <div className="h-10 w-px bg-black" />
        <Link href="/login" className={navLinkStyleWithOpacity}>
          Log in
        </Link>
        <Link
          href="/get-started"
          className="font-poppins font-semibold text-lg leading-[100%] tracking-[1%] bg-black text-white w-[140px] h-[48px] flex items-center justify-center rounded-[10px] hover:bg-gray-800 transition-colors"
        >
          Get Started
        </Link>
      </div>
    </header>
  );
}

