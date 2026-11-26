"use client";

import React from "react";
import { motion } from "framer-motion";

interface EstimateBannerSectionProps {
  onOpenModal: (mode?: "appointment" | "estimate") => void;
}

export function EstimateBannerSection({
  onOpenModal,
}: EstimateBannerSectionProps) {
  return (
    <section id="estimate" className="relative bg-[#f6f5f8] py-0">
      <div className="base-container">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="relative z-20 w-full bg-[#0b5d6a] text-center rounded-[10px] px-[20px] pt-[20px] pb-[30px] sm:p-[60px] xl:px-[100px] -mb-[100px]"
        >
          <div className="flex flex-col items-center">
            <h2 className="text-white">
              Remodeling, Replacing water &amp; sewer lines, Replacing Fixtures,
              etc.
            </h2>
            <p className="text-white">
              Free estimates are provided for jobs that will be more complex
              than a service call.
            </p>
          </div>
          <div className="mt-[40px]">
            <button
              type="button"
              onClick={() => onOpenModal("estimate")}
              className="primary-button"
            >
              Request an Estimate
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
