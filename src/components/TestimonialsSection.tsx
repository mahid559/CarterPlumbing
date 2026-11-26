"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ArrowLeft, ArrowRight } from "lucide-react";

const testimonials = [
  {
    name: "Anna Kleo",
    quote:
      "\"I'm totally impressed with the hard work the technicians put in to find the drain leak outside my house, and then fixing it in one afternoon without tearing up my yard.\"",
    rating: 4.5,
  },
  {
    name: "Tyler Durden",
    quote:
      '"Your tech did a great job! He was friendly, explained everything extremely thoroughly to us as we had no idea what our plumbing issue was, and he was timely."',
    rating: 4.5,
  },
  {
    name: "Simon Rike",
    quote:
      '"They were able to schedule an appointment within hours. The Tech was friendly and professional."',
    rating: 4.5,
  },
  {
    name: "Ron Knight",
    quote:
      '"The plumber came on time, diagnosed and recommended a fix, communicated clearly, and performed the work quickly and professionally. Problem solved!"',
    rating: 5,
  },
  {
    name: "Sandy Michels",
    quote:
      '"The technician showed up on time and fixed what was messed up by a technician from another company. He cabled the drain, got it flowing and stayed till I was completely satisfied."',
    rating: 5,
  },
  {
    name: "Lucy Bond",
    quote:
      '“My toilet was draining slowly so I called them. Even on Sunday, they responded quite quickly."',
    rating: 4.5,
  },
];

export function TestimonialsSection() {
  const [active, setActive] = useState(0);

  const prev = () =>
    setActive((curr) => (curr === 0 ? testimonials.length - 1 : curr - 1));
  const next = () =>
    setActive((curr) => (curr === testimonials.length - 1 ? 0 : curr + 1));

  const current = testimonials[active];

  return (
    <section
      id="testimonials"
      className="relative bg-[#f6f5f8] py-[60px] md:py-[80px] xl:py-[130px] overflow-hidden"
    >
      <div className="base-container">
        <div className="flex flex-col lg:flex-row items-center gap-[40px] xl:gap-[80px] w-full">
          {/* Left Floating Circular Avatars Collage */}
          <div className="w-full lg:w-1/2 flex justify-center lg:justify-start">
            <div className="relative w-full sm:w-[80%] lg:w-[90%] h-[300px] sm:h-[400px]">
              {/* White Outline Circles */}
              <div
                aria-hidden="true"
                className="absolute bottom-[58%] left-[4%] w-[70px] h-[70px] sm:w-[100px] sm:h-[100px] rounded-full border-4 border-white pointer-events-none"
              />
              <div
                aria-hidden="true"
                className="absolute top-[20%] right-[18%] w-[140px] h-[140px] sm:w-[180px] sm:h-[180px] rounded-full border-4 border-white pointer-events-none"
              />

              {/* Avatar 6 - Large Right (120px, yellow offset shadow) */}
              <button
                type="button"
                onClick={() => setActive(0)}
                aria-label="Read Anna Kleo testimonial"
                className={`absolute top-[22%] sm:top-[18%] right-0 sm:right-[5%] z-10 rounded-full overflow-hidden w-[100px] h-[100px] sm:w-[120px] sm:h-[120px] shadow-[-7px_-7px_0_0_#f4bd14] cursor-pointer transition-transform duration-300 ${
                  active === 0 ? "scale-105" : "hover:scale-105"
                }`}
              >
                <img
                  src="/images/testimonial-6.webp"
                  alt="Anna Kleo"
                  className="w-full h-full object-cover"
                />
              </button>

              {/* Avatar 5 - Center Medium (90px, teal offset shadow) */}
              <button
                type="button"
                onClick={() => setActive(1)}
                aria-label="Read Tyler Durden testimonial"
                className={`absolute bottom-[24%] sm:bottom-[34%] left-[31%] sm:left-[33%] z-10 rounded-full overflow-hidden w-[80px] h-[80px] sm:w-[90px] sm:h-[90px] shadow-[-7px_-7px_0_0_#0b5d6a] cursor-pointer transition-transform duration-300 ${
                  active === 1 ? "scale-105" : "hover:scale-105"
                }`}
              >
                <img
                  src="/images/testimonial-5.webp"
                  alt="Tyler Durden"
                  className="w-full h-full object-cover"
                />
              </button>

              {/* Avatar 4 - Top Center (60px, teal offset shadow) */}
              <button
                type="button"
                onClick={() => setActive(2)}
                aria-label="Read Simon Rike testimonial"
                className={`absolute top-0 left-[42%] sm:left-[32%] z-10 rounded-full overflow-hidden w-[60px] h-[60px] shadow-[-7px_-7px_0_0_#0b5d6a] cursor-pointer transition-transform duration-300 ${
                  active === 2 ? "scale-110" : "hover:scale-110"
                }`}
              >
                <img
                  src="/images/testimonial-4.webp"
                  alt="Simon Rike"
                  className="w-full h-full object-cover"
                />
              </button>

              {/* Avatar 3 - Mid Left (60px, yellow offset shadow) */}
              <button
                type="button"
                onClick={() => setActive(3)}
                aria-label="Read Ron Knight testimonial"
                className={`absolute top-[29%] left-[4%] sm:left-0 z-10 rounded-full overflow-hidden w-[60px] h-[60px] shadow-[-7px_-7px_0_0_#f4bd14] cursor-pointer transition-transform duration-300 ${
                  active === 3 ? "scale-110" : "hover:scale-110"
                }`}
              >
                <img
                  src="/images/testimonial-3.webp"
                  alt="Ron Knight"
                  className="w-full h-full object-cover"
                />
              </button>

              {/* Avatar 2 - Bottom Left (60px, yellow offset shadow) */}
              <button
                type="button"
                onClick={() => setActive(4)}
                aria-label="Read Sandy Michels testimonial"
                className={`absolute bottom-0 left-[8%] sm:left-[15%] z-10 rounded-full overflow-hidden w-[60px] h-[60px] shadow-[-7px_-7px_0_0_#f4bd14] cursor-pointer transition-transform duration-300 ${
                  active === 4 ? "scale-110" : "hover:scale-110"
                }`}
              >
                <img
                  src="/images/testimonial-2.webp"
                  alt="Sandy Michels"
                  className="w-full h-full object-cover"
                />
              </button>

              {/* Avatar 1 - Bottom Right (60px, teal offset shadow) */}
              <button
                type="button"
                onClick={() => setActive(5)}
                aria-label="Read Lucy Bond testimonial"
                className={`absolute bottom-[10%] right-[8%] sm:right-[19%] z-10 rounded-full overflow-hidden w-[60px] h-[60px] shadow-[-7px_-7px_0_0_#0b5d6a] cursor-pointer transition-transform duration-300 ${
                  active === 5 ? "scale-110" : "hover:scale-110"
                }`}
              >
                <img
                  src="/images/testimonial-1.webp"
                  alt="Lucy Bond"
                  className="w-full h-full object-cover"
                />
              </button>
            </div>
          </div>

          {/* Right Testimonial Slider */}
          <div className="w-full lg:w-1/2 mt-[50px] lg:mt-0">
            <div className="relative w-full md:w-[85%] lg:w-full mx-auto min-h-[340px] flex flex-col justify-between">
              <div className="min-h-[260px] flex flex-col justify-center text-center lg:text-left">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={active}
                    initial={{ opacity: 0, x: 14 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -14 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="font-dm text-[20px] text-[#121212] mb-[20px]">
                      {current.name}
                    </div>
                    <h4 className="text-[#121212] leading-[1.4em] font-bold">
                      {current.quote}
                    </h4>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Bottom Bar: Stars on Left, Arrows on Right */}
              <div className="flex items-center justify-between pt-[30px]">
                {/* Stars */}
                <div
                  className="flex items-center gap-2 text-[#f4bd14]"
                  aria-label={`${current.rating} out of 5 stars`}
                >
                  {[1, 2, 3, 4, 5].map((star) => {
                    const filled = star <= Math.floor(current.rating);
                    const half = !filled && star - 0.5 === current.rating;
                    return (
                      <span key={star} className="relative inline-flex">
                        <Star
                          className="w-[21px] h-[21px]"
                          fill={filled ? "#f4bd14" : "none"}
                          stroke="#f4bd14"
                          strokeWidth={2.2}
                        />
                        {half && (
                          <span className="absolute inset-0 overflow-hidden w-1/2">
                            <Star
                              className="w-[21px] h-[21px]"
                              fill="#f4bd14"
                              stroke="#f4bd14"
                              strokeWidth={2.2}
                            />
                          </span>
                        )}
                      </span>
                    );
                  })}
                </div>

                {/* Arrow Controls */}
                <div className="flex items-center gap-[20px]">
                  <button
                    type="button"
                    onClick={prev}
                    aria-label="Previous testimonial"
                    className="text-[#0b5d6a] hover:text-[#f4bd14] transition-colors p-1 cursor-pointer"
                  >
                    <ArrowLeft className="w-[30px] h-[30px]" strokeWidth={3} />
                  </button>
                  <button
                    type="button"
                    onClick={next}
                    aria-label="Next testimonial"
                    className="text-[#0b5d6a] hover:text-[#f4bd14] transition-colors p-1 cursor-pointer"
                  >
                    <ArrowRight className="w-[30px] h-[30px]" strokeWidth={3} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
