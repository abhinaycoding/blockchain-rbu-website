import React from 'react';
import { Calendar, MapPin, Clock } from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import HackerText from './HackerText';

const Events = () => {
  const events = [
    {
      id: 1,
      title: "Blockchain Workshop",
      date: "Oct 15, 2025",
      loc: "Seminar Hall 2",
      desc: "An introduction to Smart Contracts and Solidity for beginners.",
      status: "Closed",
      link: "https://docs.google.com/forms/"
    },
    {
      id: 2,
      title: "Web3 Hackathon",
      date: "Nov 02, 2025",
      loc: "Innovation Lab",
      desc: "24-hour coding competition to build decentralized apps.",
      status: "Closed",
      link: "https://docs.google.com/forms/"
    },
    {
      id: 3,
      title: "Guest Lecture: DeFi",
      date: "Nov 20, 2025",
      loc: "Main Auditorium",
      desc: "Expert talk on the future of Decentralized Finance.",
      status: "Closed",
      link: "https://docs.google.com/forms/"
    }
  ];

  return (
    <section id="events" className="py-16 sm:py-24 lg:py-28 bg-transparent relative z-10 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <ScrollReveal>
          <div className="flex flex-col md:flex-row justify-between md:items-end gap-4 mb-10 sm:mb-14">
            <div>
              <span className="inline-block font-mono text-[11px] uppercase tracking-[0.2em] text-primary mb-3">
                // CHAPTER LOG
              </span>
              <h2 className="text-4xl md:text-5xl font-display font-extrabold tracking-tight text-foreground mb-2">
                <HackerText text="Chapter " className="mr-2 font-sans" />
                <span className="text-primary">
                  <HackerText text="Activities" delay={200} className="font-sans" />
                </span>
              </h2>
              <p className="text-muted-foreground font-mono text-xs md:text-sm">
                Join us in our journey of building and shipping on-chain.
              </p>
            </div>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-6">
          {events.map((ev) => (
            <ScrollReveal key={ev.id}>
              <div className="prism-card rounded-xl overflow-hidden group flex flex-col h-full">
                <div className="bg-white/[0.03] p-5 sm:p-6 border-b border-white/10">
                  <div className="flex justify-between items-start">
                    <span className="px-2.5 py-1 rounded-sm font-mono text-[10px] font-semibold uppercase tracking-[0.12em] bg-white/5 border border-white/15 text-muted-foreground">
                      {ev.status}
                    </span>
                    <Calendar className="text-muted-foreground group-hover:text-primary transition-colors" size={18} />
                  </div>
                  <h3 className="text-2xl font-display font-bold tracking-tight mt-5 text-foreground group-hover:text-primary transition-colors">
                    {ev.title}
                  </h3>
                </div>

                <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between">
                  <div>
                    <p className="text-muted-foreground text-sm mb-6 leading-relaxed">{ev.desc}</p>
                    <div className="space-y-2.5 font-mono text-xs text-muted-foreground mb-6">
                      <div className="flex items-center gap-2.5">
                        <Clock size={14} className="text-primary" />
                        <span>{ev.date}</span>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <MapPin size={14} className="text-primary" />
                        <span>{ev.loc}</span>
                      </div>
                    </div>
                  </div>

                  <div className="w-full py-3 rounded-full font-mono text-[11px] uppercase tracking-[0.12em] flex items-center justify-center border border-white/10 text-muted-foreground bg-white/[0.02] cursor-not-allowed">
                    Registration Closed
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Events;
