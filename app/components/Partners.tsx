import Image from "next/image";

export default function Partners() {
  const partners = [
    { name: "HALKBANK", logo: "/halkbank.svg", height: "h-28" },
    { name: "sahibinden.com", logo: "/sahibinden.svg", height: "h-14" },
    { name: "ATASAY", logo: "/atasay.svg", height: "h-48" },
    { name: "Garanti BBVA", logo: "/garanti.svg", height: "h-54" },
    { name: "WINERGY TECHNOLOGIES", logo: "/winergy.svg", height: "h-12" },
  ];

  return (
    <section className="relative w-full py-0 px-4 z-20" style={{ backgroundColor: "#F2F2F2" }}>
      <div className="w-full">
        <div className="flex items-center justify-between gap-4 w-full">
          {partners.map((partner) => (
            <div
              key={partner.name}
              className="flex items-center justify-center flex-1"
            >
              <Image
                src={partner.logo}
                alt={partner.name}
                width={200}
                height={60}
                className={`${partner.height} w-auto object-contain`}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

