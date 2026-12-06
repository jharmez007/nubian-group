"use client";
import Image from "next/image";
import img3 from "../public/img3.jpg";
import img4 from "../public/img4.jpg";

const SectionContent02 = () => {
  return (
    <div className="bg-[#0a1b2b] flex justify-center items-start px-[5%] py-[80px] md:py-[140px] relative">
      <div className="z-10 w-full max-w-[1240px] relative mx-auto mb-[100px] md:mb-[160px]">
        {/* Mission Section */}
        <div
          id="Mission"
          className="flex flex-col md:flex-row-reverse md:mb-[140px] mb-[80px]"
        >
          {/* Image Block */}
          <div className="flex justify-center items-center w-full md:w-1/2 min-h-[250px] md:min-h-[350px] p-5 md:px-[55px] md:py-[35px] relative">
            <Image
              src={img4}
              alt="Our Mission"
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
                OUR MISSION
              </p>
              <h2 className="text-white tracking-[-0.5px] mb-4 md:mb-5 text-3xl md:text-4xl font-bold">
                Building With Precision, Innovation & Unmatched Quality
              </h2>
              <p className="text-white/60 text-sm md:text-base md:max-w-[450px]">
                At Nubian Songhai Development Limited, we are committed to delivering excellence in construction and engineering, 
                exceeding client expectations through innovative solutions, quality workmanship,
                 and unwavering professionalism.
              </p>

              <div className="flex flex-col md:flex-row mt-6 md:mt-[45px] mb-6 md:mb-[35px] gap-6 md:gap-0">
                <div className="w-full md:w-1/2 md:pr-[25px]">
                  <h5 className="text-[var(--common-green)] text-3xl md:text-[48px] font-normal leading-[1.3]">
                    2015
                  </h5>
                  <h6 className="uppercase text-[12px] md:text-[14px] font-normal tracking-[2px] text-white/60 leading-5 mb-3">
                    YEAR FOUNDED
                  </h6>
                  <p className="text-white/60 text-sm md:text-base md:max-w-[180px]">
                    Founded with a vision to be a leading and respected construction and engineering company in Nigeria, synonymous with excellence, innovation, 
                    and customer satisfaction, while contributing to the country&apos;s socio-economic growth and development.
                  </p>
                </div>
                <div className="w-full md:w-1/2 md:pr-[25px]">
                  <h5 className="text-[var(--common-green)] text-3xl md:text-[48px] font-normal leading-[1.3] mb-1">
                    1,000+
                  </h5>
                  <h6 className="uppercase text-[12px] md:text-[14px] font-normal tracking-[2px] text-white/60 leading-5 mb-3">
                    CLIENTS & PARTNERS
                  </h6>
                  <p className="text-white/60 text-sm md:text-base md:max-w-[180px]">
                    Trusted by homeowners, developers, and corporate bodies who rely on us
                    for durable construction, professional engineering, and end-to-end project 
                    management solutions.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Beginning Section */}
        <div id="Beginning" className="flex flex-col md:flex-row">
          {/* Image Block */}
          <div className="flex justify-center items-center w-full md:w-1/2 min-h-[250px] md:min-h-[350px] p-5 md:px-[55px] md:py-[35px] relative">
            <Image
              src={img3}
              alt="Our Start"
              className="w-full h-auto object-cover"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 600px"
            />
            <Image
              src="https://cdn.prod.website-files.com/5f6db7c95739ae553edf73eb/5f6db7c954d0f5cb0147835c_wave_tri_06.svg"
              alt="Pattern"
              className="w-24 md:w-50 absolute left-8 bottom-8"
            />
          </div>

          {/* Content Block */}
          <div className="flex flex-col justify-center items-start w-full md:w-1/2 min-h-[250px] md:min-h-[350px] p-5 md:px-[35px] md:py-[25px]">
            <div className="max-w-[590px] relative">
              <p className="text-[12px] md:text-[14px] font-medium tracking-[3px] uppercase text-[var(--common-green)] mb-2 md:mb-3">
                OUR START
              </p>
              <h2 className="text-white tracking-[-0.5px] mb-4 md:mb-5 text-3xl md:text-4xl font-bold">
                We are leaders in construction excellence
              </h2>
              <p className="text-white/60 text-sm md:text-base">
                Nubian Songhai Development Limited began with a clear goal. <br />
                <br />
                To raise the standard of construction and engineering by delivering work
                built on integrity, innovation, and technical precision. From our early
                days, we have focused on delivering quality structures and creating long-lasting
                value for clients across residential, commercial, and industrial sectors.
                Today, we stand as a trusted construction partner, building projects that
                inspire confidence and stand the test of time.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SectionContent02;
