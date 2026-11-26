import React from "react";

interface BrandLogoProps {
  variant?: "dark" | "light";
  size?: "sm" | "lg";
}

export function BrandLogo({ variant = "dark", size = "sm" }: BrandLogoProps) {
  const isLight = variant === "light";
  const textColor = isLight ? "#ffffff" : "#121212";
  const accentColor = "#f4bd14";
  const heightClass = size === "lg" ? "h-12" : "h-9";

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${heightClass}`}>
      <svg
        width={size === "lg" ? 36 : 30}
        height={size === "lg" ? 36 : 30}
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <circle
          cx="18"
          cy="18"
          r="16"
          stroke={isLight ? "#ffffff" : "#0b5d6a"}
          strokeWidth="2.5"
        />
        <path
          d="M18 8.5C18 8.5 11.5 16.2 11.5 20.8C11.5 24.39 14.41 27.3 18 27.3C21.59 27.3 24.5 24.39 24.5 20.8C24.5 16.2 18 8.5 18 8.5Z"
          fill={accentColor}
        />
        <path
          d="M15.4 20.6C15.4 22.1 16.55 23.3 18 23.4"
          stroke="#ffffff"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
      <span className="flex flex-col leading-none text-left">
        <span
          className="font-space font-bold tracking-tight"
          style={{
            color: textColor,
            fontSize: size === "lg" ? "22px" : "19px",
            lineHeight: 1.05,
          }}
        >
          Carter
        </span>
        <span
          className="font-dm font-medium tracking-[0.06em] uppercase"
          style={{
            color: isLight ? "rgba(255,255,255,0.78)" : "#0b5d6a",
            fontSize: size === "lg" ? "10px" : "9px",
            marginTop: "2px",
          }}
        >
          Plumbing
        </span>
      </span>
    </span>
  );
}
