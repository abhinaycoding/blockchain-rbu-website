import React from "react";
import { useNavigate } from "react-router-dom";
import logo from "@/assets/logo.jpg";
import {
  PrismHeroScrollShowcase,
  type PrismNavItem,
  type PrismProject,
  type PrismService,
} from "@/components/ui/prism-hero-scroll-showcase";

const RBU_NAV: PrismNavItem[] = [
  { label: "About", href: "#about" },
  { label: "Perks", href: "#perks" },
  { label: "Events", href: "#events" },
  { label: "Resources", href: "/resources" },
  { label: "FAQ", href: "#faq" },
];

const img = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1400&q=80`;

const RBU_PROJECTS: PrismProject[] = [
  {
    title: "Minequest",
    subtitle: "Competitive Web3 gaming & blockchain hackathon",
    date: "2026.01.19",
    highlight: "Crypto Ludo & Hunt",
    tags: ["hackathon", "gaming", "web3"],
    image: img("photo-1542751371-adc38448a05e"),
    color: "#2A5BFF",
  },
  {
    title: "Filecoin 5th",
    subtitle: "Five years of decentralized storage & IPFS",
    date: "2025.10.15",
    highlight: "Storage & Workshops",
    tags: ["filecoin", "ipfs", "storage"],
    image: img("photo-1558494949-ef010cbdcc31"),
    color: "#19C2B0",
  },
  {
    title: "Primeverse",
    subtitle: "Symposium on next-gen decentralized protocols",
    date: "2025.01.16",
    highlight: "Tech Symposium",
    tags: ["symposium", "defi", "protocols"],
    image: img("photo-1451187580459-43490279c0fa"),
    color: "#B44CFF",
  },
  {
    title: "Web3Utsav",
    subtitle: "Flagship student gathering for Web3 builders",
    date: "2024.02.07",
    highlight: "Genesis Gathering",
    tags: ["community", "solidity", "awareness"],
    image: img("photo-1540575467063-178a50c2df87"),
    color: "#FF2A85",
  },
];

const RBU_SERVICES: PrismService[] = [
  {
    title: "Smart Contracts & Security",
    body: "Weekly coding jams in Solidity, Rust, and Foundry — turning classroom theory into audited, production-ready on-chain protocols.",
    note: "Beginner track and senior protocol mentorship included.",
    badge: "Core Track 01",
    image: img("photo-1618005198919-d3d4b5a92ead"),
    color: "#2A5BFF",
  },
  {
    title: "Hackathon Squads & Infra",
    body: "Balanced builder squads across engineering, design, and pitch — backed by private RPC nodes, hardware wallets, and conference access.",
    note: "ETHIndia, Token2049 & global Web3 bounties.",
    badge: "Core Track 02",
    image: img("photo-1622737133809-d95047b9e673"),
    color: "#1A9BD0",
  },
];

type BlockchainPrismShowcaseProps = {
  onLoadProgress?: (progress: number, status: string) => void;
  onLoadComplete?: () => void;
};

export default function BlockchainPrismShowcase({
  onLoadProgress,
  onLoadComplete,
}: BlockchainPrismShowcaseProps) {
  const navigate = useNavigate();

  // Intercept internal app routes (/resources, /cooking) for instant SPA navigation
  const handleLinkCapture = (e: React.MouseEvent<HTMLDivElement>) => {
    const anchor = (e.target as HTMLElement).closest("a");
    if (!anchor) return;
    const href = anchor.getAttribute("href");
    if (!href) return;

    if (href === "/resources" || href === "/cooking") {
      e.preventDefault();
      navigate(href);
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  };

  return (
    <div id="prism-showcase" onClickCapture={handleLinkCapture}>
      <PrismHeroScrollShowcase
        brand="BLOCKCHAIN RBU"
        brandLogo={logo}
        nav={RBU_NAV}
        cta="Join Chapter"
        ctaHref="/cooking"
        heroWord={"BLOCK\nCHAIN"}
        portalWord="CHAPTER"
        projects={RBU_PROJECTS}
        statement={[
          "Decentralized tech",
          "built by students",
          "for the open web.",
        ]}
        statementNote="The official Blockchain Student Chapter at RBU — bridging academic theory and Web3 engineering through hands-on builds, research, and hackathons."
        services={RBU_SERVICES}
        accent="#2A5BFF"
        scrollLength={1400}
        distortion={1}
        grain={0.5}
        spinSpeed={0.4}
        fontFamily='"Archivo Variable", "Archivo", "Helvetica Neue", Arial, sans-serif'
        monoFamily='"JetBrains Mono Variable", "JetBrains Mono", ui-monospace, Menlo, Consolas, monospace'
        moreLabel="Explore activities"
        moreHref="#events"
        onLoadProgress={onLoadProgress}
        onLoadComplete={onLoadComplete}
      />
    </div>
  );
}
