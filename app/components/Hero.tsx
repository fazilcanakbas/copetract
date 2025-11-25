import Link from "next/link";

export default function Hero() {
  return (
    <section className="flex flex-col items-center justify-center pt-[124px] pb-20 px-4" style={{ backgroundColor: "#F2F2F2" }}>
      {/* Main Heading */}
      <h1 className="font-prata font-normal text-[72px] leading-[84px] tracking-[1%] text-black text-center max-w-[866px] mb-0">
        Smart, fast and reliable trade management.
      </h1>

      {/* Subtitle */}
      <p className="font-poppins font-normal text-[24px] leading-[100%] tracking-[1%] text-black text-center max-w-[768px] mt-6 mb-0">
        Artificial intelligence that can read your documents, understand them
        and respond to you.
      </p>

      {/* Call-to-Action Buttons */}
      <div className="flex items-center gap-[45px] mt-10">
        <Link
          href="/get-started"
          className="font-poppins font-semibold text-xl leading-[100%] tracking-[1%] bg-black text-white w-[201px] h-[60px] flex items-center justify-center rounded-[10px] hover:bg-gray-800 transition-colors"
        >
          Get Started
        </Link>
        <Link
          href="/demo"
          className="font-poppins font-semibold text-xl leading-[100%] tracking-[1%] bg-white text-black border border-black w-[236px] h-[60px] flex items-center justify-center rounded-[10px] hover:bg-gray-50 transition-colors"
        >
          Request a demo
        </Link>
      </div>
    </section>
  );
}

