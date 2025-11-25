import Image from "next/image";
import Link from "next/link";

export default function Workflow() {
  return (
    <section className="relative w-full py-12 px-4" style={{ backgroundColor: "#F2F2F2" }}>
      <div className="max-w-7xl mx-auto relative">
        {/* Heart Icon - Top Right */}
        <div className="absolute top-0 right-0 z-10">
          <Image
            src="/heart.svg"
            alt="Heart"
            width={100}
            height={100}
            className="w-auto h-auto"
          />
        </div>

        {/* Main Content */}
        <div className="flex flex-col items-center text-center pt-8">
          {/* Scooter Illustration */}
          <div className="mb-8">
            <Image
              src="/scooter.svg"
              alt="Scooter illustration"
              width={600}
              height={400}
              className="w-full max-w-2xl h-auto mx-auto"
            />
          </div>

          {/* Headline */}
          <h2 className="font-poppins font-bold text-4xl md:text-5xl text-black mb-4">
            No more contract chaos — hello smart workflows!
          </h2>

          {/* Subtitle */}
          <p className="font-poppins font-normal text-lg text-black mb-8 max-w-2xl">
            The most intuitive contract tool, rated highly by real users.
          </p>

          {/* CTA Button */}
          <Link
            href="/demo"
            className="font-poppins font-semibold text-base text-white bg-black px-8 py-3 rounded-lg hover:bg-gray-800 transition-colors inline-flex items-center gap-2"
          >
            Request a demo
          </Link>
        </div>
      </div>
    </section>
  );
}

