import Link from "next/link";
import Image from "next/image";

export default function Cards() {
  return (
    <section className="relative w-full py-12 px-4" style={{ backgroundColor: "#F2F2F2" }}>
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Left Card */}
          <div className="border border-gray-300 rounded-lg p-6 flex items-center justify-center gap-6 min-h-[200px]" style={{ backgroundColor: "#F2F2F2" }}>
            <div className="flex-1 text-left">
              <h3 className="font-poppins font-semibold text-xl text-black mb-2">
                CopeTract in 60 seconds
              </h3>
              <p className="font-poppins font-normal text-base text-black">
                Learn about CopeTract and how it can change the way your
                organization works with data.
              </p>
            </div>
            <div className="w-48 h-36 bg-white border border-gray-200 rounded-xl flex-shrink-0" />
          </div>

          {/* Right Card */}
          <div className="border border-gray-300 rounded-lg p-6 flex flex-col items-start justify-center text-left min-h-[200px]" style={{ backgroundColor: "#F2F2F2" }}>
            <h3 className="font-poppins font-semibold text-xl text-black mb-2">
              Simplify with CopeTract
            </h3>
            <p className="font-poppins font-normal text-base text-black mb-4">
              Plan it, sign it, store it safely - it&apos;s all in CopeTract.
            </p>
            <Link
              href="/learn-more"
              className="font-poppins font-normal text-base text-gray-600 hover:text-black transition-colors inline-flex items-center gap-1"
            >
              Learn more{" "}
              <Image
                src="/arrow-small-left.svg"
                alt="Arrow"
                width={20}
                height={16}
                className="w-8 h-4 align-middle"
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

