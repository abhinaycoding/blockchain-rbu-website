import React from 'react';

const CyberBackground = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Base Obsidian Background matching Prism Theme */}
      <div className="absolute inset-0 bg-[#07080b] z-[-1]" />

      {/* Hairline Coordinate Grid — desktop only */}
      <div className="hidden lg:block absolute inset-0 prism-hairline-grid [mask-image:radial-gradient(ellipse_65%_55%_at_50%_50%,#000_70%,transparent_100%)]" />

      {/* Subtle Ambient Prism Glows — desktop only */}
      <div className="hidden lg:block absolute top-[12%] left-1/2 -translate-x-1/2 w-[520px] h-[520px] bg-primary/10 rounded-full blur-[110px] will-change-transform transform-gpu" />
      <div className="hidden lg:block absolute top-[52%] left-[8%] w-[380px] h-[380px] bg-prism-teal/5 rounded-full blur-[90px] will-change-transform transform-gpu" />
      <div className="hidden lg:block absolute top-[72%] right-[8%] w-[420px] h-[420px] bg-prism-violet/5 rounded-full blur-[100px] will-change-transform transform-gpu" />
    </div>
  );
};

export default CyberBackground;
