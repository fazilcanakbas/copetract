import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer
      className="relative w-full py-20 px-4 "
      style={{
        backgroundColor: "#F2F2F2",
      }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Top Section */}
        <div className="flex flex-col md:flex-row justify-between items-start mb-12">
          {/* Logo */}
          <div className="mb-6 md:mb-0">
            <Image
              src="/copetrackt-siyah.png"
              alt="CopeTract Logo"
              width={150}
              height={50}
              className="h-auto"
            />
          </div>

          {/* Navigation Links */}
          <div className="flex items-center gap-6">
            <Link
              href="/product"
              className="font-poppins font-semibold text-xl text-black hover:opacity-80 transition-opacity"
            >
              Product
            </Link>
            <Link
              href="/support"
              className="font-poppins font-semibold text-xl text-black hover:opacity-80 transition-opacity"
            >
              Support
            </Link>
            <Link
              href="/company"
              className="font-poppins font-semibold text-xl text-black hover:opacity-80 transition-opacity flex items-center gap-2"
            >
              Company
            </Link>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-start gap-8">
          {/* Left Side - Social Media & Address */}
          <div className="flex flex-col gap-6">
            {/* Social Media Icons */}
            <div className="flex items-center gap-4">
              <Link href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
                <Image
                  src="/linkedin.svg"
                  alt="LinkedIn"
                  width={40}
                  height={40}
                  className="w-10 h-10"
                />
              </Link>
              <Link href="https://instagram.com" target="_blank" rel="noopener noreferrer">
                <Image
                  src="/instagram.svg"
                  alt="Instagram"
                  width={40}
                  height={40}
                  className="w-10 h-10"
                />
              </Link>
              <Link href="https://facebook.com" target="_blank" rel="noopener noreferrer">
                <Image
                  src="/facebook.svg"
                  alt="Facebook"
                  width={40}
                  height={40}
                  className="w-10 h-10"
                />
              </Link>
            </div>

            {/* Address */}
            <div className="font-poppins font-normal text-sm text-black space-y-1 max-w-md">
              <p>
                Üniversiteler Mh., Hacettepe Üniversitesi Teknokent, 1596. Cadde,
                6. Ar-Ge C Blok No:6C, D:82, 06800 Çankaya/Ankara
              </p>
              <p>İTÜ Arı Teknokent No:4 İç Kapı No:1101, 34485 Sanyer</p>
            </div>
          </div>

          {/* Right Side - Contact */}
          <div>
            <h3 className="font-poppins font-bold text-xl text-black">Contact</h3>
          </div>
        </div>
      </div>
    </footer>
  );
}

