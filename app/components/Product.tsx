import Image from "next/image";

export default function Product() {
  return (
    <section className="relative w-full py-12 px-4" style={{ backgroundColor: "#F2F2F2" }}>
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col items-center">
          <div className="mb-8 w-full max-w-5xl">
            <Image
              src="/product.svg"
              alt="Smart analysis illustration"
              width={1200}
              height={800}
              className="w-full h-auto"
              priority
            />
          </div>
          <div className="text-center">
            <h2 className="font-prata font-normal text-4xl text-black mb-3">
              Smart analysis, for all
            </h2>
            <p className="font-poppins font-normal text-lg text-black">
              Make your data accessible to everyone with CopeTract.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

