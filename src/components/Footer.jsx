import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Instagram, Linkedin, Mail, Heart } from 'lucide-react';
import logo from '../assets/logo.jpg';

const Footer = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const handleHashNav = (e, id) => {
    e.preventDefault();
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#07080b] border-t border-white/10 pt-14 sm:pt-20 pb-8 sm:pb-10 relative overflow-hidden z-10">
      {/* Cobalt Hairline Decor */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-px bg-gradient-to-r from-transparent via-primary to-transparent opacity-60" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 grid md:grid-cols-4 gap-8 sm:gap-12 mb-12 sm:mb-16">
        {/* Brand Column */}
        <div className="col-span-1 md:col-span-2">
          <div className="flex items-center gap-2.5 font-display font-extrabold text-xl tracking-[0.04em] mb-5 text-foreground">
            <img
              src={logo}
              alt="Blockchain RBU Logo"
              className="w-7 h-7 rounded-full object-cover border border-white/20 shrink-0"
            />
            <span>BLOCKCHAIN RBU</span>
          </div>
          <p className="text-muted-foreground font-mono text-xs md:text-sm leading-relaxed max-w-sm mb-8">
            The premier student-led Web3 community. Building the decentralized future, one block at a time.
          </p>
          <div className="flex gap-3">
            {[
              { icon: <Instagram size={18} />, href: "https://www.instagram.com/blockchain_rbu", label: "Instagram" },
              { icon: <Linkedin size={18} />, href: "#", label: "LinkedIn" }
            ].map((social, i) => (
              <a
                key={i}
                href={social.href}
                aria-label={social.label}
                target={social.href.startsWith('http') ? '_blank' : undefined}
                rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-primary hover:border-primary transition-all duration-300"
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Links Column */}
        <div>
          <h3 className="font-mono font-semibold text-foreground mb-6 uppercase tracking-[0.16em] text-[11px]">
            Platform
          </h3>
          <ul className="space-y-3.5 font-mono text-xs text-muted-foreground">
            <li>
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  if (location.pathname !== '/') navigate('/');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="hover:text-foreground transition-colors flex items-center gap-2 group"
              >
                <span className="w-0 group-hover:w-2 h-[1px] bg-primary transition-all duration-300" />
                Home
              </a>
            </li>
            <li>
              <a href="/#about" onClick={(e) => handleHashNav(e, 'about')} className="hover:text-foreground transition-colors flex items-center gap-2 group">
                <span className="w-0 group-hover:w-2 h-[1px] bg-primary transition-all duration-300" />
                About Us
              </a>
            </li>
            <li>
              <a href="/#perks" onClick={(e) => handleHashNav(e, 'perks')} className="hover:text-foreground transition-colors flex items-center gap-2 group">
                <span className="w-0 group-hover:w-2 h-[1px] bg-primary transition-all duration-300" />
                Perks
              </a>
            </li>
            <li>
              <a href="/#events" onClick={(e) => handleHashNav(e, 'events')} className="hover:text-foreground transition-colors flex items-center gap-2 group">
                <span className="w-0 group-hover:w-2 h-[1px] bg-primary transition-all duration-300" />
                Events
              </a>
            </li>
            <li>
              <Link to="/resources" onClick={() => window.scrollTo({ top: 0, behavior: 'auto' })} className="hover:text-foreground transition-colors flex items-center gap-2 group">
                <span className="w-0 group-hover:w-2 h-[1px] bg-primary transition-all duration-300" />
                Resources
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact Column */}
        <div>
          <h3 className="font-mono font-semibold text-foreground mb-6 uppercase tracking-[0.16em] text-[11px]">
            Contact
          </h3>
          <ul className="space-y-4 font-mono text-xs text-muted-foreground">
            <li className="flex items-center gap-3">
              <Mail size={15} className="text-primary shrink-0" />
              <a href="mailto:contact@blockchainrbu.in" className="hover:text-foreground transition-colors">
                contact@blockchainrbu.in
              </a>
            </li>
            <li className="text-xs leading-relaxed opacity-80">
              RCOEM Campus,<br />
              Nagpur, Maharashtra,<br />
              India - 440013
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-6 sm:pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-3 sm:gap-4 text-[11px] font-mono text-muted-foreground">
        <p>© 2026 Blockchain RBU. Open Source Protocol.</p>
        <p className="flex items-center gap-2">
          Made with <Heart size={12} className="text-primary fill-primary" /> by Prakash
        </p>
      </div>
    </footer>
  );
};

export default Footer;
