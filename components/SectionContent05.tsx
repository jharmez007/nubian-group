"use client";
import Image from "next/image";
import img22 from "../public/img22.jpg";
import img21 from "../public/img21.jpg";

const SectionContent05 = () => {
  return (
    <div className="bg-[#0a1b2b] flex justify-center items-start px-[5%] py-[80px] md:py-[140px] relative">
      <div className="z-10 w-full max-w-[1240px] relative mx-auto mb-[100px] md:mb-[160px]">
        <div
          className="flex flex-col md:flex-row-reverse md:mb-[140px] mb-[80px]"
        >
          {/* Image Block */}
          <div className="flex justify-center items-center w-full md:w-1/2 min-h-[250px] md:min-h-[350px] p-5 md:px-[55px] md:py-[35px] relative">
            <Image
              src={img22}
              alt=""
              className="w-full h-auto object-cover"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 600px"
              priority
            />
            <Image
              src="https://cdn.prod.website-files.com/5f6db7c95739ae553edf73eb/5f6db7c954d0f5dfe7478354_Mask%20Group%201.svg"
              alt="Pattern"
              className="max-w-[200px] md:max-w-[280px] absolute bottom-[4%] left-[6%]"
            />
          </div>

          {/* Content Block */}
          <div className="flex flex-col justify-center items-start w-full md:w-1/2 min-h-[250px] md:min-h-[350px] p-5 md:px-[35px] md:py-[25px]">
            <div className="max-w-[590px] relative">
              <p className="text-[12px] md:text-[14px] font-medium tracking-[3px] uppercase text-[var(--common-green)] mb-2 md:mb-3">
                Our Expertise
              </p>
              <h2 className="text-white tracking-[-0.5px] mb-4 md:mb-5 text-3xl md:text-4xl font-bold">
                Delivering Quality Building & Infrastructure Solutions
              </h2>
              <p className="text-white/60 text-sm md:text-base md:max-w-[450px]">
                At Nubian Songhai Development Limited, we provide professional
                building and infrastructure development services tailored to
                Nigeria’s growing urban and industrial needs.
                <br /><br />
                From residential and commercial buildings to civil
                infrastructure projects, we combine technical expertise,
                regulatory compliance, and disciplined execution to deliver
                durable, safe, and cost-effective developments.
              </p>

              <div className="flex mt-6 md:mt-[45px] mb-6 md:mb-[35px]">
                <div className="w-full md:pr-[25px]">
                  <h5 className="text-[var(--common-green)] text-3xl md:text-[48px] font-normal leading-[1.3] mb-1">
                    50+
                  </h5>
                  <h6 className="uppercase text-[12px] md:text-[14px] font-normal tracking-[2px] text-white/60 leading-5 mb-5">
                    Projects Delivered Nationwide
                  </h6>
                  <p className="text-white/60 text-sm md:text-base md:max-w-[180px]">
                    Successfully executed across multiple states in Nigeria
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

      
        <div id="Beginning" className="flex flex-col md:flex-row">
          {/* Image Block */}
          <div className="flex justify-center items-center w-full md:w-1/2 min-h-[250px] md:min-h-[350px] p-5 md:px-[55px] md:py-[35px] relative">
            <Image
              src={img21}
              alt=""
              className="w-full h-auto object-cover"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 600px"
            />
            <Image
              src="https://cdn.prod.website-files.com/5f6db7c95739ae553edf73eb/5f6db7c954d0f53e86478356_wave_tri_02.svg"
              alt="Pattern"
              className="w-24 md:w-80 absolute right-8 bottom-8"
            />
          </div>

          {/* Content Block */}
          <div className="flex flex-col justify-center items-start w-full md:w-1/2 min-h-[250px] md:min-h-[350px] p-5 md:px-[35px] md:py-[25px]">
            <div className="max-w-[590px] relative">
              <p className="text-[12px] md:text-[14px] font-medium tracking-[3px] uppercase text-[var(--common-green)] mb-2 md:mb-3">
                Our Approach
              </p>
              <h2 className="text-white tracking-[-0.5px] mb-4 md:mb-5 text-3xl md:text-4xl font-bold">
                Building with Confidence, Compliance & Precision
              </h2>
              <p className="text-white/60 text-sm md:text-base">
                Every successful project requires clear planning, strong
                governance, and strict adherence to standards.
                <br /><br />
                We work closely with regulatory bodies, consultants, and
                stakeholders to ensure full compliance with Nigerian building
                codes, safety regulations, and environmental requirements —
                delivering projects that stand the test of time.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SectionContent05;
