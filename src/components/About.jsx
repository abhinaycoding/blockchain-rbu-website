import React from 'react';
import { Target, Lightbulb, ArrowUpRight } from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import HackerText from './HackerText';

const About = () => {
  return (
    <section id="about" className="py-16 sm:py-24 lg:py-28 relative bg-transparent z-10 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 mb-10 sm:mb-16">
            <div>
              <span className="inline-block font-mono text-[11px] uppercase tracking-[0.2em] text-primary mb-3">
                // CHAPTER ARCHITECTURE
              </span>
              <h2 className="text-4xl md:text-5xl font-display font-extrabold tracking-tight text-foreground">
                <HackerText text="About The " className="mr-2 font-sans" />
                <span className="text-primary">
                  <HackerText text="Chapter" delay={200} className="font-sans" />
                </span>
              </h2>
            </div>
            <p className="text-muted-foreground font-mono text-xs md:text-sm max-w-md leading-relaxed">
              We are the official student body at RBU dedicated to engineering and researching decentralized systems.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Mission Card */}
          <ScrollReveal>
            <div className="group relative w-full h-full bg-[#0b0d13] border border-white/10 rounded-xl p-5 sm:p-8 md:p-10 overflow-hidden hover:border-primary/60 transition-colors duration-300">
              <div className="absolute inset-0 prism-dot-grid opacity-30 pointer-events-none" />

              <div className="relative z-10 flex flex-col h-full justify-between">
                <div>
                  <div className="flex items-center justify-between mb-10">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-md border border-white/15 flex items-center justify-center bg-white/5 text-foreground group-hover:border-primary group-hover:text-primary transition-colors">
                        <Target size={18} strokeWidth={1.75} />
                      </div>
                      <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                        Objective_01
                      </span>
                    </div>
                    <ArrowUpRight size={16} className="text-muted-foreground group-hover:text-primary transition-colors" />
                  </div>

                  <h3 className="text-2xl md:text-3xl font-display font-bold tracking-tight text-foreground mb-4">
                    Our Mission
                  </h3>

                  <p className="text-muted-foreground font-sans leading-relaxed text-sm md:text-base">
                    To build a vibrant ecosystem where students can learn, experiment, and innovate with decentralized technologies. We bridge the gap between academic theory and industry application through hands-on projects and rigorous technical research.
                  </p>
                </div>

                <div className="w-0 h-[2px] bg-primary mt-10 group-hover:w-full transition-all duration-500 ease-out" />
              </div>
            </div>
          </ScrollReveal>

          {/* Vision Card */}
          <ScrollReveal>
            <div className="group relative w-full h-full bg-[#0b0d13] border border-white/10 rounded-xl p-5 sm:p-8 md:p-10 overflow-hidden hover:border-primary/60 transition-colors duration-300">
              <div className="absolute inset-0 prism-dot-grid opacity-30 pointer-events-none" />

              <div className="relative z-10 flex flex-col h-full justify-between">
                <div>
                  <div className="flex items-center justify-between mb-10">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-md border border-white/15 flex items-center justify-center bg-white/5 text-foreground group-hover:border-primary group-hover:text-primary transition-colors">
                        <Lightbulb size={18} strokeWidth={1.75} />
                      </div>
                      <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                        Objective_02
                      </span>
                    </div>
                    <ArrowUpRight size={16} className="text-muted-foreground group-hover:text-primary transition-colors" />
                  </div>

                  <h3 className="text-2xl md:text-3xl font-display font-bold tracking-tight text-foreground mb-4">
                    Our Vision
                  </h3>

                  <p className="text-muted-foreground font-sans leading-relaxed text-sm md:text-base">
                    To be the leading student hub for Web3 innovation, producing world-class developers and leaders who will shape the consensus mechanisms, zero-knowledge systems, and protocols of the open internet.
                  </p>
                </div>

                <div className="w-0 h-[2px] bg-primary mt-10 group-hover:w-full transition-all duration-500 ease-out" />
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

export default About;
