import React from 'react';

const SectionHeading = ({ subtitle, title, description, align = "center", dark = false }) => {
  const alignClass = align === "left" ? "text-left" : align === "right" ? "text-right" : "text-center";
  
  return (
    <div className={`mb-10 md:mb-16 ${alignClass} max-w-3xl ${align === "center" ? "mx-auto" : ""}`}>
      {subtitle && (
        <span className={`inline-block text-xs md:text-sm uppercase tracking-[0.25em] font-semibold mb-3 ${dark ? "text-[#D4AF37]" : "text-[#9A7B38]"}`}>
          ✦ {subtitle} ✦
        </span>
      )}
      {title && (
        <h2 className={`text-3xl md:text-5xl font-serif font-normal tracking-tight leading-tight ${dark ? "text-[#FAF8F5]" : "text-[#4A0E17]"}`}>
          {title}
        </h2>
      )}
      {description && (
        <p className={`mt-4 text-base md:text-lg font-light leading-relaxed ${dark ? "text-[#EFE6D8]/80" : "text-[#1C1917]/75"}`}>
          {description}
        </p>
      )}
      <div className={`mt-5 flex items-center gap-2 ${align === "left" ? "justify-start" : align === "right" ? "justify-end" : "justify-center"}`}>
        <div className={`h-[1px] w-12 ${dark ? "bg-[#D4AF37]/40" : "bg-[#D4AF37]/60"}`}></div>
        <div className="w-1.5 h-1.5 rotate-45 bg-[#D4AF37]"></div>
        <div className={`h-[1px] w-12 ${dark ? "bg-[#D4AF37]/40" : "bg-[#D4AF37]/60"}`}></div>
      </div>
    </div>
  );
};

export default SectionHeading;
