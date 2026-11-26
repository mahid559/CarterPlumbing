"use client";

import React from "react";
import { Mail, Facebook, Instagram, Twitter } from "lucide-react";
import { BrandLogo } from "./BrandLogo";

interface FooterProps {
  onOpenModal: (mode?: "appointment" | "estimate") => void;
}

export function Footer({ onOpenModal }: FooterProps) {
  return (
    <footer
      id="contact"
      className="bg-[#0b5d6a] pt-[60px] xl:pt-[80px] pb-[60px]"
    >
      <div className="base-container flex flex-col">
        {/* Top Logo Row */}
        <div className="w-full flex flex-col items-center xl:items-start mb-[20px]">
          <a href="#home" className="inline-flex items-center mb-[10px]">
            <BrandLogo variant="light" size="lg" />
          </a>
        </div>

        {/* Main Footer Columns */}
        <div className="w-full flex flex-wrap xl:flex-nowrap justify-center xl:justify-between gap-x-[40px] xl:gap-x-[50px] gap-y-[40px] mb-[40px] xl:mb-[60px]">
          {/* Col 1: Brand Info, Hours & Email */}
          <div className="w-full xl:w-[30%] flex flex-col items-center xl:items-start">
            <p className="text-white text-center xl:text-left mt-[10px] mb-[10px]">
              We&apos;ll take care of all your plumbing needs.
            </p>
            <div className="mb-[15px]">
              <p className="text-white/70 text-center xl:text-left my-[6px]">
                Mon - Fri: 7am - 7pm
              </p>
              <p className="text-white/70 text-center xl:text-left my-[6px]">
                Weekend: 8am - 7pm
              </p>
            </div>
            <div className="flex items-center gap-[15px]">
              <span className="w-[24px] h-[24px] rounded-full bg-[#f4bd14] text-[#0b5d6a] flex items-center justify-center shrink-0">
                <Mail className="w-[13px] h-[13px]" strokeWidth={2.5} />
              </span>
              <a
                href="mailto:info@carterplumbing.com"
                className="font-space text-[16px] text-white/70 hover:text-white transition-colors py-[10px]"
              >
                info@carterplumbing.com
              </a>
            </div>
          </div>

          {/* Col 2: About */}
          <div className="w-[44%] md:w-auto xl:w-[15%] flex flex-col items-center xl:items-start">
            <h6 className="text-white mt-[10px] mb-[15px]">About</h6>
            <a
              href="#home"
              className="font-space text-[16px] text-white/70 hover:text-white transition-colors py-[10px]"
            >
              Homepage
            </a>
            <a
              href="#about"
              className="font-space text-[16px] text-white/70 hover:text-white transition-colors py-[10px]"
            >
              About us
            </a>
            <button
              type="button"
              onClick={() => onOpenModal("appointment")}
              className="font-space text-[16px] text-white/70 hover:text-white transition-colors py-[10px] cursor-pointer"
            >
              Contact us
            </button>
          </div>

          {/* Col 3: Pricing */}
          <div className="w-[44%] md:w-auto xl:w-[15%] flex flex-col items-center xl:items-start">
            <h6 className="text-white mt-[10px] mb-[15px]">Pricing</h6>
            <a
              href="#estimate"
              className="font-space text-[16px] text-white/70 hover:text-white transition-colors py-[10px]"
            >
              Pricing 1
            </a>
            <a
              href="#estimate"
              className="font-space text-[16px] text-white/70 hover:text-white transition-colors py-[10px]"
            >
              Pricing 2
            </a>
            <a
              href="#estimate"
              className="font-space text-[16px] text-white/70 hover:text-white transition-colors py-[10px]"
            >
              Pricing 3
            </a>
          </div>

          {/* Col 4: Services */}
          <div className="w-[44%] md:w-auto xl:w-[15%] flex flex-col items-center xl:items-start">
            <h6 className="text-white mt-[10px] mb-[15px]">Services</h6>
            <a
              href="#services"
              className="font-space text-[16px] text-white/70 hover:text-white transition-colors py-[10px]"
            >
              Services 1
            </a>
            <a
              href="#services"
              className="font-space text-[16px] text-white/70 hover:text-white transition-colors py-[10px]"
            >
              Services 2
            </a>
            <a
              href="#our-work"
              className="font-space text-[16px] text-white/70 hover:text-white transition-colors py-[10px]"
            >
              Services 3
            </a>
          </div>

          {/* Col 5: Phone & Estimate CTA */}
          <div className="w-full xl:w-[28%] flex flex-col items-center xl:items-start">
            <a
              href="tel:3070990009"
              className="font-space text-[20px] font-normal text-[#f4bd14] hover:opacity-75 transition-opacity py-[10px]"
            >
              (307) 099-0009
            </a>
            <p className="text-white text-center xl:text-left">
              We provide a free estimate for complex jobs.
            </p>
            <div className="mt-[20px]">
              <button
                type="button"
                onClick={() => onOpenModal("estimate")}
                className="primary-button"
              >
                Request an Estimate
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Row: Socials + Copyright */}
        <div className="w-full flex flex-col md:flex-row items-center justify-between gap-[24px] pt-[20px]">
          <div className="flex items-center gap-[30px]">
            <a
              href="https://www.facebook.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="Carter Plumbing Facebook"
              className="text-[#f4bd14] hover:text-[#121212] transition-colors"
            >
              <Facebook className="w-[18px] h-[18px]" fill="currentColor" strokeWidth={0} />
            </a>
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="Carter Plumbing Instagram"
              className="text-[#f4bd14] hover:text-[#121212] transition-colors"
            >
              <Instagram className="w-[18px] h-[18px]" strokeWidth={2.2} />
            </a>
            <a
              href="https://twitter.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="Carter Plumbing Twitter"
              className="text-[#f4bd14] hover:text-[#121212] transition-colors"
            >
              <Twitter className="w-[18px] h-[18px]" fill="currentColor" strokeWidth={0} />
            </a>
          </div>

          <div className="font-lato text-[14px] text-white/70 text-center md:text-right">
            © {new Date().getFullYear()} Carter Plumbing. All Rights
            Reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}
