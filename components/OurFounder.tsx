"use client";

import Image from "next/image";
import Link from "next/link";
import img20 from "../public/img20.jpg";

const OurFounder = () => {
  return (
    <div className="bg-white py-16">
      {/* Container */}
      <div className="relative z-10 w-full max-w-[1240px] mx-auto px-6">

        {/* Title Section */}
        <div id="Founder" className="flex flex-col md:flex-row max-w-[860px] mb-16 md:mb-24">
          <div className="w-full md:w-1/2 md:ml-[70px] mb-6 md:mb-0">
            <h2 className="text-4xl font-bold text-[#0b213f] tracking-[-0.5px]">
              About The Founder
            </h2>
          </div>
          <div className="w-full md:w-1/2">
            <p className="text-base leading-relaxed text-gray-600">
              With a decade of experience in Civil Engineering, Construction and Property Development, <strong>Mr. Enilevon Armstrong Coker</strong> founded
              Nubian Songhai Development Limited with a clear vision: To be a leading and respected construction and engineering company in Nigeria, 
              synonymous with excellence, innovation, and customer satisfaction, while contributing to the country&apos;s socio-economic growth and development.
            </p>
          </div>
        </div>

        {/* Founder Content + Image Side by Side */}
        <div className="flex flex-col md:flex-row items-center gap-10">

          {/* Text Section */}
          <div className="w-full md:w-1/2">
            <p className="text-base leading-relaxed text-gray-700">
              Mr. Coker’s leadership is built on integrity, strong technical expertise, and an unwavering commitment to quality.
              Over the years, he has led teams across multiple large-scale engineering and construction projects, ensuring timely delivery,
              innovation, and sustainable development practices.
            </p>
          </div>

          {/* Image Section */}
          <div className="w-full md:w-1/2">
            <Link href="#" className="block overflow-hidden rounded-lg">
              <Image
                src={img20}
                alt="Founder"
                className="w-full h-[460px] object-cover hover:scale-105 transition-transform duration-300"
              />
            </Link>
          </div>

        </div>

      </div>
    </div>
  );
};

export default OurFounder;
