"use client";

import React from "react";
import { motion } from "framer-motion";

interface AboutSectionProps {
  onOpenModal: (mode?: "appointment" | "estimate") => void;
}

export function AboutSection({ onOpenModal }: AboutSectionProps) {
  return (
    <section
      id="about"
      className="relative bg-white py-[60px] md:py-[80px] xl:py-[130px]"
    >
      <div className="base-container">
        <div className="flex flex-col lg:flex-row items-center lg:items-start gap-[40px] lg:gap-[80px] w-full">
          {/* Left Overlapping Photos Column */}
          <div className="w-full lg:w-1/2 flex flex-col relative overflow-hidden">
            <img
              src="/images/about-main.webp"
              alt="Carter Plumbing technician repairing pipes"
              className="object-cover rounded-[10px] h-[280px] sm:h-[380px] lg:h-[440px] mr-[40px] sm:mr-[80px] lg:mr-[60px] w-auto"
            />
            <div className="w-full flex justify-end relative -mt-[120px] sm:-mt-[180px] lg:-mt-[200px]">
              <img
                src="/images/about-secondary.webp"
                alt="Carter Plumbing customer support and dispatch"
                className="object-cover rounded-[10px] w-1/2 h-[180px] sm:h-[260px] lg:h-[300px] shadow-[-14px_-14px_0_0_#0b5d6a]"
              />
              {/* Yellow Circular Call-Back Badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.85 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.5 }}
                className="absolute top-[30px] sm:top-[110px] lg:top-[130px] right-[46%] w-[100px] h-[100px] sm:w-[120px] sm:h-[120px] rounded-full border-4 border-[#f4bd14] flex items-center justify-center bg-transparent"
              >
                <div className="w-[70px] h-[70px] sm:w-[90px] sm:h-[90px] rounded-full bg-[#f4bd14] flex items-center justify-center p-[14px] sm:p-[18px]">
                  <img
                    src="/images/icon-call-back.svg"
                    alt="Quick callback icon"
                    className="h-[38px] sm:h-[50px] w-auto"
                  />
                </div>
              </motion.div>
            </div>
          </div>

          {/* Right Copy Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55 }}
            className="w-full lg:w-1/2 text-center lg:text-left"
          >
            <div className="mb-[20px]">
              <h6 className="text-[#0b5d6a] capitalize mt-0 mb-[20px] text-[18px] font-normal">
                About Us
              </h6>
              <h2 className="text-[#121212]">
                We Respond To Your Call Quickly
              </h2>
            </div>
            <p className="text-[#121212]">
              You can trust our plumbers and the quality and professionalism of
              our work. Every residential plumbing technician is uniformed and
              badged, and will arrive at your home driving a vehicle stocked
              with all the necessary equipment and tools to tackle any home
              plumbing problem.
            </p>
            <div className="mt-[40px]">
              <button
                type="button"
                onClick={() => onOpenModal("appointment")}
                className="primary-button"
              >
                Request a plumber
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
