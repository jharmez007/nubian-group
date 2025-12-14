import Link from "next/link";
import Image from "next/image";

import img15 from "../public/img15.jpg";
import img10 from "../public/img10.jpg";
import img17 from "../public/img17.jpg";
import img18 from "../public/img18.jpg";
import img19 from "../public/img19.jpg";

import {
  Building,
  Construction,
  Timer,
  DraftingCompass,
  ClipboardList,
  HardHat,
} from "lucide-react";

const SectionContent = () => {
  return (
    <section
      className="relative bg-[#001632] bg-[url('https://assets-global.website-files.com/5f6db7c95739ae553edf73eb/5f6db7c954d0f57c1e478351_bg_shape.svg')] bg-no-repeat bg-left-top bg-contain px-[5%] py-[140px] flex justify-center items-start"
    >
      <div className="w-full">
        {/* OUR SERVICE AREAS */}
        <div id="Get-Started" className="max-w-7xl mx-auto mb-16">
          <div className="mb-16 max-w-3xl md:px-6">
            <p className="text-[12px] md:text-[14px] font-medium tracking-[3px] uppercase text-[#ffd659] mb-4 max-sm:text-sm">
              OUR SERVICE AREAS
            </p>
            <h3 className="text-3xl md:text-6xl font-semibold text-white mt-2">
              Innovative Construction, Engineering Excellence & Project Delivery You Can Trust
            </h3>
            <p className="mt-4 text-white/60 leading-relaxed max-w-lg">
              With years of industry experience, we deliver end-to-end construction and engineering solutions that meet the highest standards of quality and safety. 
              From managing complex building projects to executing civil works with precision, our team ensures seamless project delivery from concept to completion. 
              Whether residential, commercial, or industrial, we help clients build with confidence through reliable, innovative, and cost-effective services.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-30 mb-20 md:mb-40 md:px-6">
            {/* CARD 1 - Construction Project Management */}
            <Link
              href="/construction-project-management"
              className="group bg-white overflow-hidden shadow-md hover:shadow-lg transition-transform duration-300 transform hover:-translate-y-2 flex flex-col min-h-72"
            >
              <div className="relative h-70 w-full overflow-hidden">
                <Image
                  src={img15}
                  alt="Project Management"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <Image
                  src="https://cdn.prod.website-files.com/5f6db7c95739ae553edf73eb/5f6db7c954d0f52794478357_wave_tri_01.svg"
                  alt=""
                  aria-hidden="true"
                  className="w-30 md:w-50 absolute bottom-0 left-0 pointer-events-none z-0 transition-transform duration-300 group-hover:-translate-y-1"
                />
              </div>

              <div className="pt-11 pr-11 pb-12 pl-9 flex flex-col flex-1">
                <h5 className="text-[27px] font-semibold text-gray-900 mb-6">
                  Construction Project Management
                </h5>
                <p className="text-lg text-gray-400 flex-1">
                  Expert oversight of projects from conception to completion, ensuring timely delivery and cost-effectiveness.
                </p>
              </div>

              <div className="flex justify-end">
                <div className="bg-[#ffd659] py-5 px-7 rounded-tl-2xl transition-all">
                  <Image
                    src="https://cdn.prod.website-files.com/5f6db7c95739ae553edf73eb/5f6db7c954d0f50a5b47833d_arrow-r.svg"
                    alt="Go"
                    className="w-5 transform transition-transform duration-200 group-hover:translate-x-1"
                  />
                </div>
              </div>
            </Link>

            {/* CARD 2 - Civil Engineering Design */}
            <Link
              href="/civil-engineering-design"
              className="group bg-white overflow-hidden shadow-md hover:shadow-lg transition-transform duration-300 transform hover:-translate-y-2 flex flex-col min-h-72"
            >
              <div className="relative h-70 w-full overflow-hidden">
                <Image
                  src={img17}
                  alt="Civil Engineering Design"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <Image
                  src="https://cdn.prod.website-files.com/5f6db7c95739ae553edf73eb/5f6db7c954d0f52794478357_wave_tri_01.svg"
                  alt=""
                  aria-hidden="true"
                  className="w-30 md:w-50 absolute bottom-0 left-0 z-0 pointer-events-none transition-transform duration-300 group-hover:-translate-y-1"
                />
              </div>

              <div className="pt-11 pr-11 pb-12 pl-9 flex flex-col flex-1">
                <h5 className="text-[27px] font-semibold text-gray-900 mb-6">
                  Civil Engineering Design
                </h5>
                <p className="text-lg text-gray-400 flex-1">
                  Innovative design solutions for complex infrastructure projects, leveraging advanced technology and expertise.
                </p>
              </div>

              <div className="flex justify-end">
                <div className="bg-[#ffd659] py-5 px-7 rounded-tl-2xl transition-all">
                  <Image
                    src="https://cdn.prod.website-files.com/5f6db7c95739ae553edf73eb/5f6db7c954d0f50a5b47833d_arrow-r.svg"
                    alt="Go"
                    className="w-5 transform transition-transform duration-200 group-hover:translate-x-1"
                  />
                </div>
              </div>
            </Link>

            {/* CARD 3 - Building & Infrastructure Development */}
            <Link
              href="/infrastructure-development"
              className="group bg-white overflow-hidden shadow-md hover:shadow-lg transition-transform duration-300 transform hover:-translate-y-2 flex flex-col min-h-72"
            >
              <div className="relative h-70 w-full overflow-hidden">
                <Image
                  src={img10}
                  alt="Infrastructure Development"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <Image
                  src="https://cdn.prod.website-files.com/5f6db7c95739ae553edf73eb/5f6db7c954d0f52794478357_wave_tri_01.svg"
                  alt=""
                  aria-hidden="true"
                  className="w-30 md:w-50 absolute bottom-0 left-0 z-0 pointer-events-none transition-transform duration-300 group-hover:-translate-y-1"
                />
              </div>

              <div className="pt-11 pr-11 pb-12 pl-9 flex flex-col flex-1">
                <h5 className="text-[27px] font-semibold text-gray-900 mb-6">
                  Building & Infrastructure Development
                </h5>
                <p className="text-lg text-gray-400 flex-1">
                  Turnkey construction services for commercial, industrial, and residential projects.
                </p>
              </div>

              <div className="flex justify-end">
                <div className="bg-[#ffd659] py-5 px-7 rounded-tl-2xl transition-all">
                  <Image
                    src="https://cdn.prod.website-files.com/5f6db7c95739ae553edf73eb/5f6db7c954d0f50a5b47833d_arrow-r.svg"
                    alt="Go"
                    className="w-5 transform transition-transform duration-200 group-hover:translate-x-1"
                  />
                </div>
              </div>
            </Link>

            {/* CARD 4 - Project Consultancy */}
            <Link
              href="/project-consultancy"
              className="group bg-white overflow-hidden shadow-md hover:shadow-lg transition-transform duration-300 transform hover:-translate-y-2 flex flex-col min-h-72"
            >
              <div className="relative h-70 w-full overflow-hidden">
                <Image
                  src={img19}
                  alt="Project Consultancy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <Image
                  src="https://cdn.prod.website-files.com/5f6db7c95739ae553edf73eb/5f6db7c954d0f52794478357_wave_tri_01.svg"
                  alt=""
                  aria-hidden="true"
                  className="w-30 md:w-50 absolute bottom-0 left-0 z-0 pointer-events-none transition-transform duration-300 group-hover:-translate-y-1"
                />
              </div>

              <div className="pt-11 pr-11 pb-12 pl-9 flex flex-col flex-1">
                <h5 className="text-[27px] font-semibold text-gray-900 mb-6">
                  Project Consultancy
                </h5>
                <p className="text-lg text-gray-400 flex-1">
                  Expert advice on project feasibility, planning, and risk management.
                </p>
              </div>

              <div className="flex justify-end">
                <div className="bg-[#ffd659] py-5 px-7 rounded-tl-2xl transition-all">
                  <Image
                    src="https://cdn.prod.website-files.com/5f6db7c95739ae553edf73eb/5f6db7c954d0f50a5b47833d_arrow-r.svg"
                    alt="Go"
                    className="w-5 transform transition-transform duration-200 group-hover:translate-x-1"
                  />
                </div>
              </div>
            </Link>

            {/* CARD 5 - Real Estate Development */}
            <Link
              href="/real-estate-development"
              className="group bg-white overflow-hidden shadow-md hover:shadow-lg transition-transform duration-300 transform hover:-translate-y-2 flex flex-col min-h-72"
            >
              <div className="relative h-70 w-full overflow-hidden">
                <Image
                  src={img18}
                  alt="Real Estate Development"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <Image
                  src="https://cdn.prod.website-files.com/5f6db7c95739ae553edf73eb/5f6db7c954d0f52794478357_wave_tri_01.svg"
                  alt=""
                  aria-hidden="true"
                  className="w-30 md:w-50 absolute bottom-0 left-0 z-0 pointer-events-none transition-transform duration-300 group-hover:-translate-y-1"
                />
              </div>

              <div className="pt-11 pr-11 pb-12 pl-9 flex flex-col flex-1">
                <h5 className="text-[27px] font-semibold text-gray-900 mb-6">
                  Real Estate Development
                </h5>
                <p className="text-lg text-gray-400 flex-1">
                  Identification, acquisition, and development of strategic real estate opportunities.
                </p>
              </div>

              <div className="flex justify-end">
                <div className="bg-[#ffd659] py-5 px-7 rounded-tl-2xl transition-all">
                  <Image
                    src="https://cdn.prod.website-files.com/5f6db7c95739ae553edf73eb/5f6db7c954d0f50a5b47833d_arrow-r.svg"
                    alt="Go"
                    className="w-5 transform transition-transform duration-200 group-hover:translate-x-1"
                  />
                </div>
              </div>
            </Link>

          </div>
      </div>

        {/* FEATURES */}
        <div className="max-w-7xl mx-auto md:px-6 mb-20 md:mb-50">
          <div className="mb-10">
            <p className="text-[12px] md:text-[14px] font-medium tracking-[3px] uppercase text-[var(--common-green)] mb-4 max-sm:text-sm">
              FEATURES
            </p>
            <h3 className="text-4xl md:text-6xl font-semibold text-white mt-2">
              Core Features
            </h3>
            <p className="mt-4 text-white/60">Trusted construction expertise, efficient project management, and customized engineering solutions.</p>
          </div>

          <div className="grid sm:grid-cols-2 gap-8">
            {/* Feature Cards */}
            {[
              {
                title: "Building Construction",
                desc: "Expert residential, commercial, and industrial building solutions delivered with precision, quality, and durability.",
                icon: Building,
              },
              {
                title: "Civil Engineering Works",
                desc: "From roads to drainage and structural foundations, we execute civil projects that meet global engineering standards.",
                icon: Construction,
              },
              {
                title: "Timely & Efficient Project Delivery",
                desc: "We ensure every project is completed on schedule without compromising safety or quality.",
                icon: Timer,
              },
              {
                title: "Customized Construction Solutions",
                desc: "Tailored engineering and construction services designed to meet the unique needs of each project.",
                icon: DraftingCompass,
              },
              {
                title: "End-to-End Project Management",
                desc: "From planning to execution and final handover, we manage every stage of your construction project with full transparency.",
                icon: ClipboardList,
              },
              {
                title: "Industry Expertise",
                desc: "Years of experience delivering reliable construction and engineering services backed by a skilled professional team.",
                icon: HardHat,
              },
            ].map((feature, i) => {
              const Icon = feature.icon;

              return (
                <div
                  key={i}
                  className="max-sm:bg-white/5 rounded-2xl max-sm:p-6 py-8 flex flex-col transition"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <Icon className="w-8 h-8 text-[#ffd659]" />

                    <h6 className="text-lg md:text-xl font-semibold text-white">
                      {feature.title}
                    </h6>
                  </div>

                  <p className="text-sm md:text-base text-white/70 max-w-lg">
                    {feature.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SectionContent;

