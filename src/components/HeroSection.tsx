"use client";

import React from "react";
import { motion } from "framer-motion";

interface HeroSectionProps {
  onOpenModal: (mode?: "appointment" | "estimate") => void;
}

export function HeroSection({ onOpenModal }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative bg-[#f6f5f8] pt-[60px] sm:pt-[80px] lg:pt-[100px] pb-[60px] lg:pb-0 overflow-hidden"
    >
      <div className="base-container">
        <div className="flex flex-col-reverse lg:flex-row items-center lg:items-stretch w-full">
          {/* Left Content Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="w-full lg:w-1/2 flex flex-col justify-center items-center lg:items-start text-center lg:text-left lg:pb-[80px]"
          >
            <h1 className="text-[#121212]">
              We Provide Efficient Plumbing Services
            </h1>
            <p className="text-[#121212] max-w-[540px]">
              We provide comprehensive, around-the-clock services to business,
              commercial, multi-family residential and industrial customers.
            </p>

            {/* CTA Row */}
            <div className="flex flex-col sm:flex-row items-center gap-[20px] sm:gap-[30px] mt-[30px] mb-[40px]">
              <a href="#about" className="primary-button">
                More About Us
              </a>
              <button
                type="button"
                onClick={() => onOpenModal("appointment")}
                className="link-underline"
              >
                Contact Us
              </button>
            </div>

            {/* Stats Counters */}
            <div className="w-full flex flex-wrap lg:flex-nowrap justify-center lg:justify-start gap-x-[20px] gap-y-[10px]">
              <div className="w-full sm:w-[46%] lg:w-1/3 lg:border-r-2 lg:border-white lg:pr-4">
                <div className="font-space font-normal text-[34px] lg:text-[42px] leading-none text-[#0b5d6a] mt-[10px] lg:mt-0 mb-[6px]">
                  500+
                </div>
                <p className="text-[#121212] m-0">Satisfied Clients</p>
              </div>
              <div className="w-full sm:w-[46%] lg:w-1/3 lg:border-r-2 lg:border-white lg:pr-4">
                <div className="font-space font-normal text-[34px] lg:text-[42px] leading-none text-[#0b5d6a] mt-[10px] lg:mt-0 mb-[6px]">
                  900+
                </div>
                <p className="text-[#121212] m-0">Projects Completed</p>
              </div>
              <div className="w-full sm:w-[46%] lg:w-1/3">
                <div className="font-space font-normal text-[34px] lg:text-[42px] leading-none text-[#0b5d6a] mt-[10px] lg:mt-0 mb-[6px]">
                  60+
                </div>
                <p className="text-[#121212] m-0">Expert Plumbers</p>
              </div>
            </div>
          </motion.div>

          {/* Right Image + Geometric Circles Column */}
          <div className="w-full lg:w-1/2 flex justify-center items-end relative mb-[24px] lg:mb-0 min-h-[210px] sm:min-h-[380px] lg:min-h-[600px]">
            {/* Background Geometric Circles */}
            <div
              aria-hidden="true"
              className="absolute inset-0 flex justify-center items-center lg:items-end pointer-events-none"
            >
              {/* Main Teal Circle */}
              <div className="absolute rounded-full bg-[#0b5d6a] w-[160px] h-[160px] sm:w-[320px] sm:h-[320px] md:w-[400px] md:h-[400px] lg:w-[460px] lg:h-[460px] xl:w-[500px] xl:h-[500px] lg:bottom-[60px]" />
              {/* White Outline Circle */}
              <div className="absolute rounded-full border-4 border-white w-[56px] h-[56px] sm:w-[110px] sm:h-[110px] lg:w-[140px] lg:h-[140px] bottom-[10%] right-[16%] lg:bottom-[110px] lg:right-[17px]" />
              {/* Top-Right Yellow Outline Circle */}
              <div className="absolute rounded-full border-4 border-[#f4bd14] w-[72px] h-[72px] sm:w-[120px] sm:h-[120px] lg:w-[148px] lg:h-[148px] top-[10%] right-[10%] lg:top-[105px] lg:right-[6px]" />
              {/* Mid-Left Small Yellow Outline Circle */}
              <div className="absolute rounded-full border-4 border-[#f4bd14] w-[40px] h-[40px] sm:w-[64px] sm:h-[64px] lg:w-[76px] lg:h-[76px] bottom-[30%] left-[14%] lg:bottom-[250px] lg:left-[24px]" />
            </div>

            {/* Plumber Cutout Image */}
            <img
              src="/images/hero-plumber.webp"
              alt="Carter Plumbing professional plumber"
              className="relative z-10 w-[55%] sm:w-[52%] lg:w-[90%] max-h-[220px] sm:max-h-[420px] lg:max-h-[700px] object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
