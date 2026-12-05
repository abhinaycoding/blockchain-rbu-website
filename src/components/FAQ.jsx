import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      q: "I am from a non-CS branch (Mech/Civil). Can I join?",
      a: "Absolutely! Blockchain is an interdisciplinary field. We need people who understand economics, governance, and logic just as much as coders. We have a specific 'Beginner Track' to help you get started."
    },
    {
      q: "Will I get Activity Points / Attendance for events?",
      a: "Yes. For all major workshops and hackathons, we provide official participation certificates which can be used to claim college activity points. Attendance is provided for approved full-day events."
    },
    {
      q: "What is Blockchain?",
      a: "A blockchain is a distributed ledger with growing lists of records (blocks) that are securely linked together via cryptographic hashes."
    },
    {
      q: "Will I get Incentives?",
      a: "Yes! Based on your work and contribution."
    },
    {
      q: "When are the Meets held? I have classes.",
      a: "We respect your academic schedule. Most sessions are held on Saturday afternoons or weekdays after 4:00 PM. We also record sessions for our members to watch later."
    },
    {
      q: "How can I join the Core Committee?",
      a: "Recruitment happens at the start of every new academic year. We look for consistency over skill. If you show up to events, build projects, and help others, you will be noticed."
    }
  ];

  return (
    <section className="py-16 sm:py-24 lg:py-28 bg-transparent relative z-10 border-t border-white/10" id="faq">
      <div className="hidden lg:block absolute left-[8%] top-[20%] w-[360px] h-[360px] bg-primary/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="hidden lg:block absolute right-[10%] bottom-[8%] w-[300px] h-[300px] bg-prism-cyan/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="text-center mb-10 sm:mb-14">
          <span className="inline-block font-mono text-[11px] uppercase tracking-[0.2em] text-primary mb-3">
            // PROTOCOL KNOWLEDGEBASE
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-extrabold tracking-tight text-foreground">
            STUDENT <span className="text-primary">FAQ</span>
          </h2>
          <p className="mt-4 font-mono text-xs md:text-sm text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Everything you need to know before joining Blockchain RBU.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className={`group border rounded-xl overflow-hidden transition-all duration-300 ${
                openIndex === i
                  ? 'border-primary/70 bg-[#0d1018] shadow-[0_0_28px_rgba(42,91,255,0.16)]'
                  : 'border-white/10 bg-[#0b0d13]/80 hover:border-white/25'
              }`}
            >
              <button
                type="button"
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex justify-between items-start gap-3 sm:gap-4 p-4 sm:p-6 md:p-7 text-left"
              >
                <div className="flex items-start gap-4">
                  <span className={`mt-1 text-[10px] font-mono tracking-[0.22em] ${openIndex === i ? 'text-primary' : 'text-muted-foreground'}`}>
                    0{i + 1}
                  </span>
                  <span className={`font-sans font-semibold text-base md:text-lg leading-relaxed transition-colors ${openIndex === i ? 'text-foreground' : 'text-foreground/85 group-hover:text-foreground'}`}>
                    {faq.q}
                  </span>
                </div>

                <span
                  className={`mt-1 shrink-0 w-8 h-8 rounded-full border flex items-center justify-center transition-all duration-300 ${
                    openIndex === i
                      ? 'border-primary text-primary bg-primary/10'
                      : 'border-white/20 text-muted-foreground group-hover:border-white/40 group-hover:text-foreground'
                  }`}
                >
                  {openIndex === i ? <Minus size={15} /> : <Plus size={15} />}
                </span>
              </button>

              <div
                className={`overflow-hidden transition-all duration-500 ease-in-out ${
                  openIndex === i ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <p className="px-4 sm:px-6 md:px-7 pb-5 sm:pb-7 pt-3 sm:pt-4 text-muted-foreground leading-relaxed border-t border-white/10 mx-4 sm:mx-6 md:mx-7 text-sm md:text-base">
                  {faq.a}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
