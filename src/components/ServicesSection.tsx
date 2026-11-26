"use client";

import React from "react";
import { motion } from "framer-motion";

interface ServicesSectionProps {
  onOpenModal: (mode?: "appointment" | "estimate") => void;
}

const services = [
  {
    category: "Maintenance",
    title: "Drain cleaning",
    description:
      "Our drain cleaning services include floor drains, downspout drains, storm drains, sewer drains, and more.",
    image: "/images/service-drain.jpg",
  },
  {
    category: "Repair",
    title: "Fixing pipes",
    description:
      "Our plumbers are experts in pipe repair, replacement and cleaning.",
    image: "/images/service-pipes.jpg",
  },
  {
    category: "Repair",
    title: "Emergency plumber",
    description: "Emergency plumbers at your service 24 hours per day",
    image: "/images/service-emergency.jpg",
  },
];

export function ServicesSection({ onOpenModal }: ServicesSectionProps) {
  return (
    <section
      id="services"
      className="relative bg-white pt-0 pb-[60px] md:pb-[80px] xl:pb-[130px]"
    >
      {/* Decorative Background Circles */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 -top-[150px] bottom-0 overflow-hidden pointer-events-none"
      >
        <div className="absolute top-0 right-[22%] w-[60px] h-[60px] lg:w-[100px] lg:h-[100px] rounded-full border-4 border-[#f6f5f8]" />
        <div className="absolute top-[100px] right-0 w-[240px] h-[240px] lg:w-[300px] lg:h-[300px] rounded-full border-4 border-[#f6f5f8]" />
        <div className="absolute bottom-[4%] lg:bottom-[24%] left-[2%] lg:left-[4%] w-[60px] h-[60px] lg:w-[100px] lg:h-[100px] rounded-full border-4 border-[#f6f5f8]" />
      </div>

      <div className="base-container flex flex-col items-center">
        {/* Section Heading */}
        <div className="text-center max-w-[740px] mx-auto mb-[40px] md:mb-[60px]">
          <h6 className="text-[#0b5d6a] capitalize mt-0 mb-[20px] text-[18px] font-normal">
            Our Services
          </h6>
          <h2 className="text-[#121212]">What Can We Help You With ?</h2>
        </div>

        {/* 3 Service Cards */}
        <div className="w-full flex flex-wrap justify-center gap-[30px] xl:gap-[40px]">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="w-full md:w-[47%] xl:w-[31%] overflow-hidden"
            >
              <img
                src={service.image}
                alt={service.title}
                className="w-full h-[340px] object-cover rounded-[10px]"
              />
              <div className="relative bg-[#f6f5f8] rounded-[10px] min-h-0 md:min-h-[297px] -mt-[100px] mx-[20px] p-[20px] sm:p-[40px]">
                <a
                  href="#our-work"
                  className="block font-space text-[16px] text-[#0b5d6a] hover:text-[#121212] transition-colors mb-1"
                >
                  {service.category}
                </a>
                <h5 className="text-[#121212] hover:text-[#f4bd14] transition-colors cursor-pointer">
                  <a href="#our-work">{service.title}</a>
                </h5>
                <p className="text-[#121212]">{service.description}</p>
                <div className="mt-[20px]">
                  <button
                    type="button"
                    onClick={() => onOpenModal("estimate")}
                    className="link-underline"
                  >
                    Explore
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-[40px]">
          <a href="#our-work" className="primary-button">
            More Services
          </a>
        </div>
      </div>
    </section>
  );
}
