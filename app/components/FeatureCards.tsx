import Image from "next/image";

export default function FeatureCards() {
  return (
    <section className="relative w-full py-12 px-4" style={{ backgroundColor: "#F2F2F2" }}>
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Left Card */}
          <div className="bg-white rounded-lg p-6">
            <div className="mb-6">
              <Image
                src="/left-2.svg"
                alt="Create once, collaborate everywhere"
                width={600}
                height={400}
                className="w-full h-auto"
              />
            </div>
            <h3 className="font-prata font-normal text-3xl text-black mb-3">
              Create once, collaborate everywhere
            </h3>
            <p className="font-poppins font-normal text-base text-black">
              Prepare it once and sign it whenever and wherever you want.
            </p>
          </div>

          {/* Right Card */}
          <div className="bg-white rounded-lg p-6">
            <div className="mb-6">
              <Image
                src="/right-2.svg"
                alt="Your Smart Contract Assistant"
                width={600}
                height={400}
                className="w-full h-auto"
              />
            </div>
            <h3 className="font-prata font-normal text-3xl text-black mb-3">
              Your Smart Contract Assistant
            </h3>
            <p className="font-poppins font-normal text-base text-black">
              Analyze risks, ask questions of archived documents, and provide
              summaries and translations in seconds.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

