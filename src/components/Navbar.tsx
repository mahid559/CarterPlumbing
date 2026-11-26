"use client";

import React, { useState, useEffect } from "react";
import { Search, X, ChevronDown } from "lucide-react";
import { BrandLogo } from "./BrandLogo";

interface NavbarProps {
  onOpenModal: (mode?: "appointment" | "estimate") => void;
}

const aboutLinks = [
  { label: "About Us", href: "#about" },
  { label: "Why Choose Us", href: "#about" },
  { label: "How We Work", href: "#our-work" },
  { label: "Our Team", href: "#team" },
  { label: "Contact Us", href: "#contact" },
];

const serviceLinks = [
  { label: "Drain Cleaning", href: "#services" },
  { label: "Fixing Pipes", href: "#services" },
  { label: "Emergency Plumber", href: "#services" },
  { label: "Water Heater Repair", href: "#our-work" },
];

const pricingLinks = [
  { label: "Free Estimate", href: "#estimate" },
  { label: "Residential Rates", href: "#estimate" },
  { label: "Commercial Plans", href: "#estimate" },
];

const allPagesCol1 = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Our Services", href: "#services" },
  { label: "How We Work", href: "#our-work" },
  { label: "Contact Us", href: "#contact" },
];

const allPagesCol2 = [
  { label: "Before / After", href: "#projects" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Free Estimate", href: "#estimate" },
  { label: "Our Team", href: "#team" },
];

export function Navbar({ onOpenModal }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileDropdown, setMobileDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSearchOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.toLowerCase().trim();
    setSearchOpen(false);
    setSearchQuery("");
    if (q.includes("drain") || q.includes("pipe") || q.includes("emergency") || q.includes("service")) {
      document.querySelector("#services")?.scrollIntoView({ behavior: "smooth" });
    } else if (q.includes("team") || q.includes("plumber")) {
      document.querySelector("#team")?.scrollIntoView({ behavior: "smooth" });
    } else if (q.includes("estimate") || q.includes("price")) {
      document.querySelector("#estimate")?.scrollIntoView({ behavior: "smooth" });
    } else if (q.includes("project") || q.includes("before") || q.includes("after")) {
      document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" });
    } else if (q.includes("review") || q.includes("testimonial")) {
      document.querySelector("#testimonials")?.scrollIntoView({ behavior: "smooth" });
    } else if (q.includes("contact") || q.includes("phone") || q.includes("call")) {
      document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
    } else {
      document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <header className="absolute top-0 left-0 right-0 z-50 h-[60px] lg:h-[100px] py-[10px] flex items-center bg-transparent">
        <div className="w-full mx-auto px-[15px] xl:px-[50px] 2xl:px-[80px] flex items-center justify-between">
          {/* Brand */}
          <a href="#home" className="lg:w-[18%] shrink-0 inline-flex items-center">
            <BrandLogo variant="dark" size="sm" />
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center justify-center"
          >
            <a
              href="#home"
              className="font-dm text-[16px] leading-none text-[#121212] hover:text-[#f4bd14] px-[20px] py-[20px] transition-colors"
            >
              Home
            </a>

            {/* About Dropdown */}
            <div className="relative group">
              <a
                href="#about"
                className="font-dm text-[16px] leading-none text-[#121212] hover:text-[#f4bd14] px-[20px] py-[20px] inline-flex items-center gap-1 transition-colors"
              >
                About
              </a>
              <div className="invisible opacity-0 group-hover:visible group-hover:opacity-100 transition-all duration-200 absolute left-0 top-full w-[200px] bg-white border border-black/[0.18] py-[20px] px-[20px] shadow-[0_0_10px_rgba(0,0,0,0.04)] z-50">
                <div className="flex flex-col overflow-hidden">
                  {aboutLinks.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      className="group/item flex items-center w-full -ml-[31px] hover:ml-0 py-[8px] font-space text-[16px] font-bold text-[#121212] hover:text-[#f4bd14] transition-all duration-300"
                    >
                      <span className="inline-block w-[16px] h-[2px] bg-[#f4bd14] mr-[15px] shrink-0" />
                      {item.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Services Dropdown */}
            <div className="relative group">
              <a
                href="#services"
                className="font-dm text-[16px] leading-none text-[#121212] hover:text-[#f4bd14] px-[20px] py-[20px] inline-flex items-center gap-1 transition-colors"
              >
                Services
              </a>
              <div className="invisible opacity-0 group-hover:visible group-hover:opacity-100 transition-all duration-200 absolute left-0 top-full w-[210px] bg-white border border-black/[0.18] py-[20px] px-[20px] shadow-[0_0_10px_rgba(0,0,0,0.04)] z-50">
                <div className="flex flex-col overflow-hidden">
                  {serviceLinks.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      className="group/item flex items-center w-full -ml-[31px] hover:ml-0 py-[8px] font-space text-[16px] font-bold text-[#121212] hover:text-[#f4bd14] transition-all duration-300"
                    >
                      <span className="inline-block w-[16px] h-[2px] bg-[#f4bd14] mr-[15px] shrink-0" />
                      {item.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Pricing Dropdown */}
            <div className="relative group">
              <a
                href="#estimate"
                className="font-dm text-[16px] leading-none text-[#121212] hover:text-[#f4bd14] px-[20px] py-[20px] inline-flex items-center gap-1 transition-colors"
              >
                Pricing
              </a>
              <div className="invisible opacity-0 group-hover:visible group-hover:opacity-100 transition-all duration-200 absolute left-0 top-full w-[200px] bg-white border border-black/[0.18] py-[20px] px-[20px] shadow-[0_0_10px_rgba(0,0,0,0.04)] z-50">
                <div className="flex flex-col overflow-hidden">
                  {pricingLinks.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      className="group/item flex items-center w-full -ml-[31px] hover:ml-0 py-[8px] font-space text-[16px] font-bold text-[#121212] hover:text-[#f4bd14] transition-all duration-300"
                    >
                      <span className="inline-block w-[16px] h-[2px] bg-[#f4bd14] mr-[15px] shrink-0" />
                      {item.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <a
              href="#projects"
              className="font-dm text-[16px] leading-none text-[#121212] hover:text-[#f4bd14] px-[20px] py-[20px] transition-colors"
            >
              Projects
            </a>

            {/* All Pages Megamenu */}
            <div className="relative group">
              <span className="font-dm text-[16px] leading-none text-[#121212] hover:text-[#f4bd14] px-[20px] py-[20px] inline-flex items-center gap-1 cursor-pointer transition-colors">
                All Pages
              </span>
              <div className="invisible opacity-0 group-hover:visible group-hover:opacity-100 transition-all duration-200 absolute right-0 top-full w-[380px] bg-white border border-black/[0.18] py-[20px] px-[20px] shadow-[0_0_10px_rgba(0,0,0,0.04)] z-50 flex gap-4">
                <div className="w-1/2 flex flex-col overflow-hidden">
                  {allPagesCol1.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      className="flex items-center w-full -ml-[31px] hover:ml-0 py-[8px] font-space text-[16px] font-bold text-[#121212] hover:text-[#f4bd14] transition-all duration-300"
                    >
                      <span className="inline-block w-[16px] h-[2px] bg-[#f4bd14] mr-[15px] shrink-0" />
                      {item.label}
                    </a>
                  ))}
                </div>
                <div className="w-1/2 flex flex-col overflow-hidden">
                  {allPagesCol2.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      className="flex items-center w-full -ml-[31px] hover:ml-0 py-[8px] font-space text-[16px] font-bold text-[#121212] hover:text-[#f4bd14] transition-all duration-300"
                    >
                      <span className="inline-block w-[16px] h-[2px] bg-[#f4bd14] mr-[15px] shrink-0" />
                      {item.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </nav>

          {/* Right Search + Appointment CTA */}
          <div className="hidden lg:flex items-center justify-end gap-[10px] w-[18%] ml-[20px] shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search site"
              className="p-[10px] text-[#121212] hover:text-[#f4bd14] transition-colors cursor-pointer"
            >
              <Search className="w-[18px] h-[18px]" strokeWidth={3} />
            </button>
            <button
              type="button"
              onClick={() => onOpenModal("appointment")}
              className="primary-button-outline whitespace-nowrap"
            >
              Appointment
            </button>
          </div>

          {/* Mobile Hamburger Button (staggered lines matching reference) */}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
            className="lg:hidden p-2 text-[#121212] cursor-pointer flex flex-col items-end justify-center gap-[5px]"
          >
            <span className="block w-[18px] h-[2px] bg-[#121212] rounded-full" />
            <span className="block w-[24px] h-[2px] bg-[#121212] rounded-full" />
            <span className="block w-[16px] h-[2px] bg-[#121212] rounded-full" />
          </button>
        </div>
      </header>

      {/* Desktop Full-Screen Search Overlay */}
      {searchOpen && (
        <div className="fixed inset-0 z-[100] bg-white/95 flex flex-col items-center justify-center px-5">
          <button
            type="button"
            onClick={() => setSearchOpen(false)}
            aria-label="Close search"
            className="absolute top-[40px] right-[40px] p-2 text-[#121212] hover:text-[#f4bd14] transition-colors cursor-pointer"
          >
            <X className="w-7 h-7" />
          </button>
          <form
            onSubmit={handleSearchSubmit}
            className="w-full max-w-[1140px] flex flex-col"
          >
            <input
              type="search"
              autoFocus
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Enter search keyword (e.g. drain cleaning, emergency, estimate)"
              required
              className="w-full h-[60px] bg-transparent border-none outline-none font-lato text-[18px] text-[#121212] placeholder:text-[#afafaf]"
            />
            <div className="w-full h-[3px] bg-[#f4bd14] mb-[20px]" />
            <div className="flex justify-center">
              <button type="submit" className="primary-button">
                Search
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Mobile / Tablet Slide-Over Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[100] lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/40"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative z-10 w-[320px] max-w-[90%] bg-white h-full overflow-y-auto shadow-xl flex flex-col">
            <div className="flex items-center justify-between h-[60px] px-[20px] py-[15px] border-b border-[#f6f5f8]">
              <a href="#home" onClick={() => setMobileOpen(false)}>
                <BrandLogo variant="dark" size="sm" />
              </a>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="p-1 text-[#121212] cursor-pointer"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="flex flex-col px-[20px] pt-[20px] pb-[30px] gap-1">
              <a
                href="#home"
                onClick={() => setMobileOpen(false)}
                className="font-dm text-[16px] text-[#121212] py-[10px]"
              >
                Home
              </a>

              {/* Mobile Accordion: About */}
              <div>
                <button
                  type="button"
                  onClick={() =>
                    setMobileDropdown(mobileDropdown === "about" ? null : "about")
                  }
                  className="w-full flex items-center justify-between font-dm text-[16px] text-[#121212] py-[10px] cursor-pointer"
                >
                  <span>About</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      mobileDropdown === "about" ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {mobileDropdown === "about" && (
                  <div className="flex flex-col pl-4 pb-2">
                    {aboutLinks.map((item) => (
                      <a
                        key={item.label}
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className="font-space font-bold text-[15px] text-[#121212] hover:text-[#f4bd14] py-[8px]"
                      >
                        {item.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>

              {/* Mobile Accordion: Services */}
              <div>
                <button
                  type="button"
                  onClick={() =>
                    setMobileDropdown(
                      mobileDropdown === "services" ? null : "services"
                    )
                  }
                  className="w-full flex items-center justify-between font-dm text-[16px] text-[#121212] py-[10px] cursor-pointer"
                >
                  <span>Services</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      mobileDropdown === "services" ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {mobileDropdown === "services" && (
                  <div className="flex flex-col pl-4 pb-2">
                    {serviceLinks.map((item) => (
                      <a
                        key={item.label}
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className="font-space font-bold text-[15px] text-[#121212] hover:text-[#f4bd14] py-[8px]"
                      >
                        {item.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>

              {/* Mobile Accordion: Pricing */}
              <div>
                <button
                  type="button"
                  onClick={() =>
                    setMobileDropdown(
                      mobileDropdown === "pricing" ? null : "pricing"
                    )
                  }
                  className="w-full flex items-center justify-between font-dm text-[16px] text-[#121212] py-[10px] cursor-pointer"
                >
                  <span>Pricing</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      mobileDropdown === "pricing" ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {mobileDropdown === "pricing" && (
                  <div className="flex flex-col pl-4 pb-2">
                    {pricingLinks.map((item) => (
                      <a
                        key={item.label}
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className="font-space font-bold text-[15px] text-[#121212] hover:text-[#f4bd14] py-[8px]"
                      >
                        {item.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>

              <a
                href="#projects"
                onClick={() => setMobileOpen(false)}
                className="font-dm text-[16px] text-[#121212] py-[10px]"
              >
                Projects
              </a>

              <a
                href="#testimonials"
                onClick={() => setMobileOpen(false)}
                className="font-dm text-[16px] text-[#121212] py-[10px]"
              >
                Testimonials
              </a>

              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="font-dm text-[16px] text-[#121212] py-[10px]"
              >
                Contact Us
              </a>

              <div className="pt-5">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenModal("appointment");
                  }}
                  className="primary-button w-full"
                >
                  Appointment
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
