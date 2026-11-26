"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const accordionItems = [
  {
    title: "Water Heater Repair & Installation",
    icon: "/images/icon-water-heater.svg",
    content:
      "If you’re noticing your hot water isn’t as hot as you’d like it to be or notice discolored water from the hot water tap, it might be time to get your hot water heater checked out. Over time, water heaters often suffer from sediment build-up that can damage the tank. To remove these sediments, it may be necessary to drain and flush your tank. We recommend that a professional perform water heater repair to avoid any potential issues.",
  },
  {
    title: "Sewer and Water Line Repair and Service",
    icon: "/images/icon-pipe.svg",
    content:
      "Just like many other plumbing issues, a leak in your water line could start small—but it will likely only get worse the longer you wait to repair it. That's why it's smart to call in the professionals before a minor headache becomes a big problem that's costly to repair.",
  },
  {
    title: "Drain Service and Repair",
    icon: "/images/icon-drain.svg",
    content:
      "Part of keeping your drains in good condition is making sure they are cleaned regularly. In addition to water, the drains and pipes in your house also have to stand up against food debris, grease, soap, and hair, so it makes sense that they’d need a good cleaning once in a while. If you’re noticing your sinks aren’t draining as quickly as they used to, give us a call — we have options that can help.",
  },
];

interface OurWorkSectionProps {
  onOpenModal: (mode?: "appointment" | "estimate") => void;
}

export function OurWorkSection({ onOpenModal }: OurWorkSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section
      id="our-work"
      className="relative bg-white pt-[160px] md:pt-[180px] xl:pt-[230px] pb-[60px] md:pb-[80px] xl:pb-[130px]"
    >
      <div className="base-container">
        <div className="flex flex-col lg:flex-row items-start gap-[40px] lg:gap-[80px] w-full">
          {/* Left Column */}
          <div className="w-full lg:w-1/2 text-center lg:text-left">
            <div className="mb-[20px]">
              <h6 className="text-[#0b5d6a] capitalize mt-0 mb-[20px] text-[18px] font-normal">
                Our Work
              </h6>
              <h2 className="text-[#121212]">Great service, great value!</h2>
            </div>
            <p className="text-[#121212]">
              We can fix your problem and clean up your water damage
            </p>
            <div className="mt-[40px]">
              <button
                type="button"
                onClick={() => onOpenModal("estimate")}
                className="primary-button"
              >
                Learn More
              </button>
            </div>
          </div>

          {/* Right Accordion Column */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="w-full lg:w-1/2 flex flex-col"
          >
            {accordionItems.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={item.title}
                  className="border-4 border-[#f6f5f8] bg-white rounded-[10px] w-full mb-[15px] px-[20px] sm:px-[30px] py-[20px]"
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between py-[10px] text-left cursor-pointer group"
                  >
                    <div className="flex items-center gap-[20px] sm:gap-[25px]">
                      <img
                        src={item.icon}
                        alt=""
                        className="h-[30px] w-[30px] object-contain shrink-0"
                      />
                      <h6 className="m-0 text-[#121212] group-hover:text-[#0b5d6a] transition-colors text-[18px] sm:text-[20px] font-bold leading-[1.2]">
                        {item.title}
                      </h6>
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <p className="mt-[12px] mb-[6px] text-[#121212]">
                          {item.content}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
