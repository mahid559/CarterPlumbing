"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

interface ProjectsSectionProps {
  onOpenModal: (mode?: "appointment" | "estimate") => void;
}

const projects = [
  {
    title: "Plumbing Install",
    description:
      "Whether your project is large or small, residential or commercial we can deliver a quality project on time.",
    beforeImage: "/images/project-1-before.webp",
    afterImage: "/images/project-1-after.webp",
  },
  {
    title: "Remodeling, Plumbing Install",
    description:
      "Whether your project is large or small, residential or commercial we can deliver a quality project on time.",
    beforeImage: "/images/project-2-before.webp",
    afterImage: "/images/project-2-after.webp",
  },
];

export function ProjectsSection({ onOpenModal }: ProjectsSectionProps) {
  return (
    <section
      id="projects"
      className="relative bg-white py-[60px] md:py-[80px] xl:py-[130px] overflow-hidden"
    >
      <div className="base-container flex flex-col items-center">
        {/* Section Title */}
        <div className="text-center max-w-[740px] mx-auto mb-[40px] md:mb-[60px]">
          <h6 className="text-[#0b5d6a] capitalize mt-0 mb-[20px] text-[18px] font-normal">
            Our Projects
          </h6>
          <h2 className="text-[#121212]">Before And After</h2>
        </div>

        {/* 2-Column Before/After Cards */}
        <div className="w-full flex flex-wrap justify-center gap-[40px]">
          {projects.map((project, idx) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group w-full md:w-[47%] xl:w-[48%] overflow-hidden"
            >
              {/* Split Before / After Photo Pair */}
              <div className="relative w-full rounded-[10px] overflow-hidden flex">
                <div className="w-1/2 overflow-hidden border-r-2 border-[#f4bd14]">
                  <img
                    src={project.beforeImage}
                    alt={`${project.title} before`}
                    className="w-full h-[340px] object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="w-1/2 overflow-hidden border-l-2 border-[#f4bd14]">
                  <img
                    src={project.afterImage}
                    alt={`${project.title} after`}
                    className="w-full h-[340px] object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              </div>

              {/* Project Description + Circular Arrow Button */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-[20px] mt-[20px] text-center sm:text-left">
                <div>
                  <h5 className="text-[#121212]">{project.title}</h5>
                  <p className="text-[#121212]">{project.description}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenModal("estimate")}
                  aria-label={`Request estimate for ${project.title}`}
                  className="shrink-0 w-[70px] h-[70px] lg:w-[80px] lg:h-[80px] rounded-full bg-[#f4bd14] flex items-center justify-center cursor-pointer transition-transform duration-300 hover:scale-90"
                >
                  <ArrowRight
                    className="w-[36px] h-[36px] text-white -rotate-[40deg]"
                    strokeWidth={3.2}
                  />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
