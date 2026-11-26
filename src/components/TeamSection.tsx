"use client";

import React from "react";
import { motion } from "framer-motion";
import { Instagram, Facebook, Phone, Twitter } from "lucide-react";

const teamMembers = [
  {
    name: "Jeremy Erickson",
    role: "Plumber",
    image: "/images/team-1.webp",
  },
  {
    name: "Mae Mendez",
    role: "Plumber",
    image: "/images/team-2.webp",
  },
  {
    name: "Ben Paulo",
    role: "Plumber",
    image: "/images/team-3.webp",
  },
  {
    name: "Erik Peters",
    role: "Plumber",
    image: "/images/team-4.webp",
  },
];

export function TeamSection() {
  return (
    <section
      id="team"
      className="relative bg-[#f6f5f8] py-[60px] md:py-[80px] xl:py-[130px] overflow-hidden"
    >
      {/* White Outline Decorative Circles */}
      <div
        aria-hidden="true"
        className="absolute top-[7%] lg:top-[20%] right-[3%] w-[140px] h-[140px] rounded-full border-4 border-white pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-[2%] lg:bottom-[8%] left-[10%] w-[60px] h-[60px] rounded-full border-4 border-white pointer-events-none"
      />

      <div className="base-container flex flex-col items-center">
        {/* Section Title */}
        <div className="text-center max-w-[740px] mx-auto mb-[40px] md:mb-[60px]">
          <h6 className="text-[#0b5d6a] capitalize mt-0 mb-[20px] text-[18px] font-normal">
            Our Team
          </h6>
          <h2 className="text-[#121212]">Plumbing Professionals</h2>
        </div>

        {/* 4-Column Team Grid */}
        <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-[20px] gap-y-[30px] md:gap-y-[40px] pb-[10px]">
          {teamMembers.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="group relative h-[400px] rounded-[10px] overflow-hidden shadow-[0_10px_0_0_#f4bd14] flex items-end"
            >
              {/* Background Image */}
              <img
                src={member.image}
                alt={member.name}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />

              {/* Subtle Dark Teal Overlay + Content */}
              <div className="relative z-10 w-full h-full bg-[#07373f]/25 group-hover:bg-[#07373f]/45 transition-colors duration-300 flex flex-col justify-end p-[24px] lg:p-[40px] lg:pb-[24px]">
                <h4 className="text-white mb-[8px] mt-0 text-left">
                  {member.name}
                </h4>
                <p className="text-white m-0 text-left">{member.role}</p>

                {/* Social Icons Slide Up on Hover */}
                <div className="flex items-center gap-[20px] mt-[14px] translate-y-[60px] opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                  <a
                    href="https://www.instagram.com/"
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${member.name} Instagram`}
                    className="text-white hover:text-[#f4bd14] transition-colors"
                  >
                    <Instagram className="w-[18px] h-[18px]" />
                  </a>
                  <a
                    href="https://www.facebook.com/"
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${member.name} Facebook`}
                    className="text-white hover:text-[#f4bd14] transition-colors"
                  >
                    <Facebook className="w-[18px] h-[18px]" />
                  </a>
                  <a
                    href="tel:3070990009"
                    aria-label={`Call ${member.name}`}
                    className="text-white hover:text-[#f4bd14] transition-colors"
                  >
                    <Phone className="w-[18px] h-[18px]" />
                  </a>
                  <a
                    href="https://twitter.com/"
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${member.name} Twitter`}
                    className="text-white hover:text-[#f4bd14] transition-colors"
                  >
                    <Twitter className="w-[18px] h-[18px]" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
