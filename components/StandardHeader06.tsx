import Link from "next/link";

const StandardHeader06 = () => {
  return (
    <section
      className="bg-fixed relative min-h-[70vh] flex items-center px-[3%] text-white bg-cover bg-center"
      style={{ backgroundImage: "url('/img18.jpg')" }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[rgba(10,27,43,.47)] via-[rgba(10,27,43,.76)] to-[#0a1b2b]" />

      <div className="relative z-10 w-full max-w-7xl mx-auto text-center md:text-left px-6">
        <div className="max-w-2xl">
          {/* Subtitle */}
          <p className="text-[12px] md:text-[14px] font-medium tracking-[3px] uppercase text-[var(--common-green)] mb-5 max-sm:text-sm fade-slide">
            Real Estate Development
          </p>

          {/* Heading */}
          <h1 className="max-sm:text-2xl text-3xl md:text-6xl font-bold mb-4 fade-slide delay-200">
            Building Value. Shaping Communities.
          </h1>

          {/* Paragraph */}
          <p className="max-sm:text-sm text-lg text-gray-400 mb-14 md:max-w-xl fade-slide delay-400">
            We develop thoughtfully designed residential and commercial properties
            that combine functionality, aesthetics, and long-term value. From land
            acquisition and planning to construction and delivery, our team ensures
            every project is built to the highest standards — creating spaces people
            are proud to live, work, and invest in.
          </p>

          {/* Button */}
          <div className="inline-block fade-slide delay-600">
            <Link
              href="/contact"
              className="bg-transparent border hover:bg-white text-white hover:text-black px-8 py-4 font-mono rounded-full font-medium transition"
            >
              Start Your Project
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default StandardHeader06
