import Image from "next/image";
import Link from "next/link";

export default function Mobile() {
  return (
    <section className="relative w-full py-12 px-0">
      <div className="w-full">
        <div
          className="flex flex-col md:flex-row items-center h-[500px]"
          style={{ 
            backgroundColor: "#F2F2F2",
            border: "20px solid #BFF6B2"
          }}
        >
          {/* Left Section - Text */}
          <div className="flex-1 h-full flex flex-col justify-center px-12">
            {/* Logo */}
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gray-800 rounded flex items-center justify-center">
                <span className="text-white font-bold text-lg">C</span>
              </div>
              <span className="font-poppins font-semibold text-3xl">
                <span className="opacity-60">Cope</span>
                <span className="opacity-100">Tract</span>
              </span>
            </div>

            {/* Headline */}
            <h2 className="font-poppins font-bold text-4xl md:text-5xl text-black mb-4">
              Smart Contracting, Now Mobile
            </h2>

            {/* Tagline */}
            <p className="font-poppins font-normal text-lg text-black mb-8">
              Ask AI, track tasks, and sign documents instantly — all from your
              mobile device.
            </p>

            {/* CTA Button */}
            <Link
              href="/demo"
              className="font-poppins font-normal text-sm text-black border border-gray-300 px-3 py-1.5 rounded-lg hover:opacity-80 transition-opacity inline-flex items-center gap-1 max-w-fit"
              style={{ backgroundColor: "transparent" }}
            >
              Request a demo{" "}
              <Image
                src="/arrow-small-left.svg"
                alt="Arrow"
                width={16}
                height={12}
                className="w-4 h-3"
              />
            </Link>
          </div>

          {/* Right Section - Phone Mockups */}
          <div className="flex-1 relative flex items-end justify-center h-full px-0" style={{ paddingBottom: 0, gap: 0 }}>
            {/* Left Phone - phone2 */}
            <Image
              src="/phone2.png"
              alt="CopeTract Mobile App"
              width={600}
              height={1200}
              className="w-auto h-140"
              style={{ objectFit: "contain", objectPosition: "bottom" }}
            />
            {/* Right Phone - phone */}
            <Image
              src="/phone.png"
              alt="CopeTract Mobile App"
              width={600}
              height={1000}
              className="w-auto h-140"
              style={{ 
                objectFit: "contain", 
                objectPosition: "bottom",
                transform: "translateY(0px)",
                marginLeft: "-290px"
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

