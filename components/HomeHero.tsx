import Link from "next/link";

export default function HomeHero() {
  return (
    <section
      className="bg-fixed relative h-screen flex items-end pb-30 md:pb-40 text-white bg-cover bg-bottom"
      style={{ backgroundImage: "url('/img7.jpg')" }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[rgba(10,27,43,.47)] via-[rgba(16,51,85,.80)] to-[#0a1b2b]" />

      <div className="relative z-10 w-full max-w-7xl mx-auto text-center md:text-left px-6">
        <div className="max-w-2xl">
          <p className="text-[12px] md:text-[14px] font-medium tracking-[3px] uppercase text-[#ffd659] mb-4 max-sm:text-sm">
            Shaping Tomorrow&apos;s Landscapes
          </p>
          <h1 className="max-sm:text-2xl text-3xl md:text-4xl font-bold mb-4">
             Your Trusted Partner in Construction & Engineering
          </h1>
          <p className="max-sm:text-sm text-lg mb-14">
            Nubian Songhai Development Limited is a multidisciplinary construction and engineering company specializing in the delivery of high-quality infrastructure and building projects. Our expertise spans Construction Project Management, Civil Engineering Design, Building and Infrastructure Development, Project Consultancy, and Real Estate Development.
          </p>
          <Link
            href="/contact"
            className="bg-[#ffd659] hover:bg-[#e9b518] text-[#001632] px-8 py-4 font-mono rounded-full font-medium transition"
          >
            Get Started
          </Link>
        </div>
      </div>
    </section>
  );
}
