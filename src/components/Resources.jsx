import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Terminal, Code, Database, ExternalLink, ShieldAlert, Coins, Image, Users } from 'lucide-react';
import HackerText from './HackerText';

const resourceCategories = [
  {
    title: "Web3 Fundamentals",
    icon: BookOpen,
    accent: "#2A5BFF",
    links: [
      { name: "Ethereum Org Learning", url: "https://ethereum.org/en/developers/docs/" },
      { name: "Web3 University", url: "https://www.web3.university/" },
      { name: "Binance Academy", url: "https://academy.binance.com/en" }
    ]
  },
  {
    title: "Smart Contracts (Solidity)",
    icon: Terminal,
    accent: "#B44CFF",
    links: [
      { name: "CryptoZombies (Interactive)", url: "https://cryptozombies.io/" },
      { name: "Solidity by Example", url: "https://solidity-by-example.org/" },
      { name: "Remix IDE", url: "https://remix.ethereum.org/" }
    ]
  },
  {
    title: "Frontend & Web3.js",
    icon: Code,
    accent: "#1A9BD0",
    links: [
      { name: "Ethers.js Docs", url: "https://docs.ethers.org/v6/" },
      { name: "Web3.js Docs", url: "https://web3js.readthedocs.io/" },
      { name: "useDApp", url: "https://usedapp.io/" }
    ]
  },
  {
    title: "Development Tools",
    icon: Database,
    accent: "#fafafa",
    links: [
      { name: "Hardhat", url: "https://hardhat.org/" },
      { name: "Foundry", url: "https://book.getfoundry.sh/" },
      { name: "Alchemy (Nodes/APIs)", url: "https://www.alchemy.com/" }
    ]
  },
  {
    title: "Security & Auditing",
    icon: ShieldAlert,
    accent: "#FF2A85",
    links: [
      { name: "Smart Contract Best Practices", url: "https://consensys.github.io/smart-contract-best-practices/" },
      { name: "Ethernaut by OpenZeppelin", url: "https://ethernaut.openzeppelin.com/" },
      { name: "Slither (Static Analysis)", url: "https://github.com/crytic/slither" }
    ]
  },
  {
    title: "DeFi & Tokenomics",
    icon: Coins,
    accent: "#E6B800",
    links: [
      { name: "DeFi Developer Roadmap", url: "https://github.com/OffcierCia/DeFi-Developer-Road-Map" },
      { name: "Uniswap V3 Book", url: "https://uniswapv3book.com/" },
      { name: "Tokenomics Frameworks", url: "https://tokenomicsdao.com/" }
    ]
  },
  {
    title: "NFTs & IPFS",
    icon: Image,
    accent: "#C4763A",
    links: [
      { name: "IPFS Documentation", url: "https://docs.ipfs.tech/" },
      { name: "ERC721 Standard", url: "https://eips.ethereum.org/EIPS/eip-721" },
      { name: "Pinata API Docs", url: "https://docs.pinata.cloud/" }
    ]
  },
  {
    title: "Community & Jobs",
    icon: Users,
    accent: "#19C2B0",
    links: [
      { name: "CryptoJobsList", url: "https://cryptojobslist.com/" },
      { name: "Web3 Career", url: "https://web3.career/" },
      { name: "Buildspace", url: "https://buildspace.so/" }
    ]
  }
];

const Resources = () => {
  return (
    <section id="resources" className="relative py-16 sm:py-24 pt-28 sm:pt-36 min-h-screen bg-[#07080b] overflow-hidden z-10">
      <div className="absolute inset-0 prism-hairline-grid opacity-70 pointer-events-none" />
      <div className="hidden lg:block absolute top-0 right-[-10%] w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="hidden lg:block absolute bottom-0 left-[-10%] w-[500px] h-[500px] bg-prism-teal/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="text-center mb-10 sm:mb-16">
          <span className="inline-block font-mono text-[11px] uppercase tracking-[0.2em] text-primary mb-3">
            // DEVELOPER CURRICULUM
          </span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-display font-extrabold tracking-tight text-foreground mb-4"
          >
            <HackerText text="LEARNING " className="mr-3 font-sans" />
            <span className="text-primary">
              <HackerText text="RESOURCES" delay={200} className="font-sans" />
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-muted-foreground font-mono tracking-[0.2em] uppercase text-xs md:text-sm"
          >
            // Master the decentralized web
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {resourceCategories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.06, duration: 0.45 }}
              className="p-5 sm:p-6 bg-[#0b0d13] border border-white/10 rounded-xl transition-all duration-300 hover:border-primary/60 group flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div
                    className="w-10 h-10 rounded-md border border-white/15 bg-white/[0.03] flex items-center justify-center group-hover:scale-105 transition-transform duration-300"
                    style={{ color: category.accent }}
                  >
                    <category.icon size={20} />
                  </div>
                  <span className="font-mono text-[10px] tracking-[0.2em] text-muted-foreground">
                    0{index + 1}
                  </span>
                </div>

                <h3 className="text-lg font-display font-bold tracking-tight text-foreground mb-4">
                  {category.title}
                </h3>

                <ul className="space-y-3">
                  {category.links.map((link, linkIndex) => (
                    <li key={linkIndex}>
                      <a
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 font-mono text-xs text-muted-foreground hover:text-foreground transition-colors group/link"
                      >
                        <span
                          className="w-1.5 h-1.5 rounded-full transition-colors shrink-0"
                          style={{ backgroundColor: category.accent }}
                        />
                        <span className="truncate">{link.name}</span>
                        <ExternalLink size={12} className="ml-auto shrink-0 opacity-0 -translate-x-1 group-hover/link:opacity-100 group-hover/link:translate-x-0 transition-all text-primary" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Resources;
