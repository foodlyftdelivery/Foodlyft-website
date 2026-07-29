import React from "react";

// FoodLyft brand mark — uses the provided running-waiter logo.
export const Logo = ({ variant = "dark", size = 32, withMark = true, className = "" }) => {
  const textColor = variant === "light" ? "#FFFFFF" : "#0D3F9B";
  const accentColor = variant === "light" ? "#DFF2FF" : "#4DA3FF";

  return (
    <div className={`flex items-center gap-2.5 ${className}`} data-testid="foodlyft-logo">
      {withMark && (
        <div
          className="relative flex items-center justify-center rounded-[12px] overflow-hidden bg-white"
          style={{
            width: size + 10,
            height: size + 10,
            boxShadow: "0 6px 18px rgba(21,87,214,0.22)",
          }}
        >
          <img
            src="/foodlyft-logo.jpeg"
            alt="FoodLyft"
            className="w-full h-full object-cover"
            draggable="false"
          />
        </div>
      )}
      <span
        className="font-display font-extrabold tracking-tight"
        style={{ color: textColor, fontSize: size * 0.86, letterSpacing: "-0.02em" }}
      >
        Food<span style={{ color: accentColor }}>Lyft</span>
      </span>
    </div>
  );
};
