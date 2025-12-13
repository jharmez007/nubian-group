"use client";

import React from "react";
import { Handshake, Medal, Lightbulb, Smile, ShieldCheck } from "lucide-react";

const OurPeople = () => {
  return (
    <div className="bg-white bg-[url('https://assets-global.website-files.com/5f6db7c95739ae553edf73eb/5f6db7c954d0f5d2c14782e4_bg_shade.svg')] bg-no-repeat bg-cover justify-center items-start py-20 px-[5%] md:py-[160px]">
      {/* Values Section */}
      <div id="Values" className="relative z-10 w-full max-w-[1240px] mx-auto mt-20 md:mt-[140px]">
        <div
          className="w-full min-h-[400px] md:min-h-[700px] mb-8 md:mb-20 relative bg-[url('https://assets-global.website-files.com/5f6db7c95739ae553edf73eb/5f75b902278e8a47e3fb3e94_our%20values-about-min.JPG')] bg-cover bg-center"
        >
          <div className="bg-gray-50 md:min-w-[450px] min-h-[120px] absolute bottom-0 left-0 p-[65px] pl-[25px]">
            <h2 className="text-4xl text-[#0b213f] font-bold">Our Values</h2>
            <div className="bg-[#ff5757] w-[70px] h-[2px] mt-[35px]" />
          </div>
        </div>

        <div className="flex flex-col md:flex-row flex-wrap">
          {[
            {
              title: "Integrity",
              icon: Handshake,
              desc: `We operate with transparency and honesty in all our dealings.`,
            },
            {
              title: "Excellence",
              icon: Medal,
              desc: `We strive for excellence in all aspects of our work.`,
            },
            {
              title: "Innovation",
              icon: Lightbulb,
              desc: `We embrace innovation and creativity in our projects and services.`,
            },
            {
              title: "Client Satisfaction",
              icon: Smile,
              desc: `We prioritize client needs and deliver exceptional service.`,
            },
            {
              title: "Safety",
              icon: ShieldCheck,
              desc: `We ensure a safe working environment and prioritize the well-being of our stakeholders.`,
            },
          ].map((value, idx) => {
            const Icon = value.icon;
            return (
              <div key={idx} className="w-full md:w-1/3 p-4">
                <h3 className="text-3xl font-semibold mb-4 md:mb-6 text-slate-800 flex items-center gap-3">
                  <Icon className="w-7 h-7 text-[#ff5757]" />
                  {value.title}
                </h3>
                <p className="text-slate-500 md:text-base leading-relaxed whitespace-pre-line">
                  {value.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default OurPeople;

//  {/* Our People Section */}
//       <div className="relative z-10 w-full max-w-[1240px] mx-auto">
//         <div className="flex flex-col md:flex-row max-w-[860px] mb-16 md:mb-[100px] gap-8">
//           <div className="w-full md:w-1/2">
//             <h2 className="text-3xl md:text-4xl text-[#0b213f] font-bold tracking-[-0.5px] mb-5">
//               Our People
//             </h2>
//           </div>
//           <div className="w-full md:w-1/2">
//             <p className="text-slate-600 text-left text-base md:text-lg leading-relaxed mb-4">
//               At MET Connect and Sons Nigeria Limited, our people make the difference. 
//               From freight forwarding experts to customs clearance specialists, 
//               our team works with one goal in mind — moving your cargo smoothly, safely, and on time.
//             </p>
//           </div>
//         </div>
//       </div>

//       {/* People Grid */}
//       <div id="People" className="relative z-10 w-full max-w-[1240px] mx-auto flex justify-center md:justify-end -top-10 md:-top-[100px]">
//         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 w-full max-w-full md:max-w-[70%] mt-10 md:mt-[60px]">
//           {[
//             "https://cdn.prod.website-files.com/5f6db7c95739ae553edf73eb/5f7b074472bcbe3ee5da57fc_IMG_0591-min.png",
//             "https://cdn.prod.website-files.com/5f6db7c95739ae553edf73eb/5f7b072172bcbe1accda57e0_IMG_3496-min.png",
//             "https://cdn.prod.website-files.com/5f6db7c95739ae553edf73eb/5f7b076124cbf3b8a703fe34_IMG_0020-min.png",
//             "https://cdn.prod.website-files.com/5f6db7c95739ae553edf73eb/5f7b077a793e7f98694ee522_IMG_3875-min.png",
//             "https://cdn.prod.website-files.com/5f6db7c95739ae553edf73eb/5f7b0a2893f475484c3cef8e_IMG_9577-min.png",
//             "https://cdn.prod.website-files.com/5f6db7c95739ae553edf73eb/5f88a9aedc059f38550ecd9f_Gurcharan%27s%20dauter.jpeg",
//             "https://cdn.prod.website-files.com/5f6db7c95739ae553edf73eb/5f9863d44754d59f092af21e_Wahglobal1.jpeg",
//           ].map((src, idx) => (
//             <div key={idx} className="inline-block max-w-full">
//               <img
//                 src={src}
//                 alt={`Team member ${idx + 1}`}
//                 width={400}
//                 height={400}
//                 className="w-full h-auto mx-auto relative"
//               />
//             </div>
//           ))}

//           {/* CTA Button */}
//           <Link
//             href="/contact"
//             className="sm:absolute bottom-[10%] left-[55%] bg-[#00d38c] text-[#001632] rounded-full px-6 md:px-8 py-3 md:py-4 text-base md:text-lg font-medium mt-6 inline-block text-center font-mono"
//           >
//             Get in touch
//           </Link>
//         </div>
//       </div>