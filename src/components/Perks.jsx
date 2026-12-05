import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Code, Users, Rocket, Globe, Terminal, Cpu } from 'lucide-react';

const SpotlightCard = ({ icon, title, description, index }) => {
  const Icon = icon;
  const divRef = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const handleMouseMove = (e) => {
    if (!divRef.current) return;
    const rect = divRef.current.getBoundingClientRect();
    setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <div
      ref={divRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setOpacity(1)}
      onMouseLeave={() => setOpacity(0)}
      className="relative overflow-hidden rounded-xl border border-white/10 bg-[#0b0d13] px-5 py-6 sm:px-7 sm:py-9 transition-colors duration-300 hover:border-primary/50"
    >
      {/* Cobalt Spotlight Fill */}
      <div
        className="pointer-events-none absolute -inset-px opacity-0 transition duration-300"
        style={{
          opacity,
          background: `radial-gradient(520px circle at ${position.x}px ${position.y}px, rgba(42, 91, 255, 0.16), transparent 45%)`,
        }}
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-start gap-4">
        <div className="w-full flex items-center justify-between">
          <div className="rounded-md bg-primary/10 border border-primary/30 p-2.5 text-primary">
            <Icon size={20} />
          </div>
          <span className="font-mono text-[10px] tracking-[0.2em] text-muted-foreground">
            0{index + 1}
          </span>
        </div>
        <h3 className="text-xl font-display font-bold tracking-tight text-foreground mt-2">
          {title}
        </h3>
        <p className="text-muted-foreground text-sm leading-relaxed">{description}</p>
      </div>
    </div>
  );
};

const Perks = () => {
  const perks = [
    {
      icon: Code,
      title: "Hands-on Workshops",
      description: "Don't just watch tutorials. Build real dApps, Smart Contracts, and NFT marketplaces in our weekly coding jams."
    },
    {
      icon: Users,
      title: "Elite Network",
      description: "Connect with founders, VCs, and senior developers. Our alumni work at top protocols like Polygon and Solana."
    },
    {
      icon: Rocket,
      title: "Hackathon Squads",
      description: "Never hack alone. We form balanced teams (Dev + Design + Pitch) to dominate global Web3 hackathons."
    },
    {
      icon: Globe,
      title: "Global Access",
      description: "Get free tickets to major crypto conferences (Token2049, ETHIndia) through our partnership program."
    },
    {
      icon: Terminal,
      title: "Dev Infrastructure",
      description: "Access our private RPC nodes and cloud credits. Build your startup idea without worrying about AWS bills."
    },
    {
      icon: Cpu,
      title: "Hardware Access",
      description: "Experiment with Ledger hardware wallets and Raspberry Pi nodes available in our campus lab."
    }
  ];

  return (
    <section id="perks" className="bg-transparent py-16 sm:py-24 lg:py-28 relative overflow-hidden z-10 border-t border-white/10">
      <div className="hidden lg:block absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[128px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="mb-10 sm:mb-14 max-w-2xl">
          <span className="inline-block font-mono text-[11px] uppercase tracking-[0.2em] text-primary mb-3">
            // MEMBER ADVANTAGES
          </span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-display font-extrabold tracking-tight text-foreground mb-4"
          >
            Why Join The Chapter?
          </motion.h2>
          <p className="text-base text-muted-foreground font-mono">
            We provide the unfair advantage you need to break into the Web3 industry.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {perks.map((perk, index) => (
            <SpotlightCard key={index} index={index} {...perk} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Perks;
