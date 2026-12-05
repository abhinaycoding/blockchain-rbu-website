import React from 'react';
import { ArrowLeft } from 'lucide-react';
import logo from '../assets/logo.jpg';

const Cooking = ({ onBack }) => {
  return (
    <div className="min-h-screen bg-[#07080b] flex flex-col items-center justify-center relative overflow-hidden text-foreground pt-24 pb-16">
      {/* Hairline Grid & Cobalt Glow */}
      <div className="absolute inset-0 prism-hairline-grid opacity-80 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] bg-primary/15 rounded-full blur-[120px] pointer-events-none" />

      {/* Chapter Logo */}
      <div className="relative z-10 mb-8">
        <img
          src={logo}
          alt="Blockchain RBU Logo"
          className="w-28 h-28 sm:w-36 sm:h-36 rounded-full object-cover border border-white/15 shadow-[0_0_40px_rgba(42,91,255,0.28)]"
        />
      </div>

      {/* Main Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 max-w-4xl">
        <span className="inline-block font-mono text-[11px] uppercase tracking-[0.22em] text-primary mb-4">
          // MEMBERSHIP PORTAL
        </span>

        {/* Chromatic Split Headline */}
        <h1 className="text-4xl sm:text-6xl md:text-8xl font-display font-extrabold tracking-tighter mb-6 relative leading-none">
          <span className="absolute -left-[2px] -top-[2px] w-full text-prism-magenta opacity-45 select-none pointer-events-none">
            SOMETHING IS COOKING...
          </span>
          <span className="absolute left-[2px] top-[2px] w-full text-primary opacity-55 select-none pointer-events-none">
            SOMETHING IS COOKING...
          </span>
          <span className="relative z-10 text-foreground">
            SOMETHING IS COOKING...
          </span>
        </h1>

        <p className="text-muted-foreground font-mono text-xs sm:text-sm md:text-base tracking-[0.18em] uppercase mb-12 leading-relaxed">
          // The builders are deploying the contract
          <br />
          // Please wait for confirmation
        </p>

        {/* Back Button */}
        <button
          type="button"
          onClick={onBack}
          className="group inline-flex items-center gap-3 px-7 py-3.5 border border-foreground/80 rounded-full font-mono text-xs uppercase tracking-[0.14em] text-foreground hover:bg-foreground hover:text-background transition-all duration-200"
        >
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
          <span>Return to Base</span>
        </button>
      </div>
    </div>
  );
};

export default Cooking;
