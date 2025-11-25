import Image from "next/image";
import Link from "next/link";

export default function Demo() {
  return (
    <section className="relative w-full py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div
          className="py-12 px-8 rounded-xl"
          style={{ backgroundColor: "#E9F4EB" }}
        >
          <div className="flex flex-col items-center text-center mb-8">
            <h2 className="font-poppins font-normal text-3xl text-[#2D5A3D] mb-4">
              A smart contracting platform{" "}
              <span className="font-bold text-[#1A3D26]">for your</span>
              <br />
              <span className="font-bold text-5xl text-[#1A3D26]">
                whole organization
              </span>
            </h2>
            <p className="font-poppins font-normal text-lg text-[#2D5A3D] mb-6 max-w-2xl">
              Centralize contract creation, collaboration, and signing – all in
              one secure platform.
            </p>
            <Link
              href="/demo"
              className="font-poppins font-normal text-lg text-[#2D5A3D] hover:opacity-80 transition-opacity inline-flex items-center gap-2"
            >
              Request a demo{" "}
              <Image
                src="/arrow-small-left.svg"
                alt="Arrow"
                width={20}
                height={16}
                className="w-5 h-4"
              />
            </Link>
          </div>
          <div className="flex justify-center">
            <Image
              src="/demo.svg"
              alt="CopeTract Demo"
              width={1200}
              height={800}
              className="w-full max-w-6xl h-auto"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}

