import { SiDotnet, SiWalletconnect, SiReact } from "react-icons/si";
import type { IconType } from "react-icons";

export const contactLinks = {
  github: "https://github.com/mrchaosdev",
  x: "https://x.com/Chaos_dev_",
  email: "mrchaos235@gmail.com",
};

export const bootLines = [
  "sync.identity / CHAOSDEV",
  "load.module / WEB2_FULLSTACK",
  "load.module / WEB3_FRONTEND",
  "translate.protocol / CHAIN_TO_PRODUCT",
  "signal.acquired / BRAND_READY",
];

export const protocolProps = [
  { name: "stack", value: '"Next.js / React / .NET / wagmi"', tone: "cyan" },
  { name: "status", value: '"available"', tone: "lime" },
  { name: "mode", value: '"web3 -> web2 translation"', tone: "pink" },
];

export type Project = {
  index: string;
  name: string;
  type: string;
  summary: string;
  stack: string[];
  href?: string;
  live: string;
  image: string;
  imageAlt: string;
  focus: string;
  details: string[];
  tone: string;
  visual: string;
  metric: string;
  featured?: boolean;
};

export const web3Projects: Project[] = [
  {
    index: "01",
    name: "ChaosPay",
    type: "PAYMENTS",
    summary: "USDC payments on Arc. Connect a wallet, send a payment link or QR, and keep a receipt with the transaction.",
    stack: ["Next.js", "wagmi", "WalletConnect"],
    href: "https://github.com/mrchaosdev/arc-payment",
    live: "https://www.chaospayment.xyz/",
    image: "/projects/chaospay.png",
    imageAlt: "ChaosPay homepage with a USDC payment request",
    focus: "Payment link, QR, receipt",
    details: ["Wallet connect and Arc network", "Shareable payment links and QR", "Receipts tied to the transaction"],
    tone: "cyan",
    visual: "mint",
    metric: "USDC / ARC",
    featured: true,
  },
  {
    index: "02",
    name: "ProofPulse",
    type: "ONCHAIN RESEARCH",
    summary: "Looks up who moved a token, using Nansen, and keeps the wallet records next to the conclusion.",
    stack: ["Next.js", "TypeScript", "Nansen"],
    href: "https://github.com/mrchaosdev/proofpulse",
    live: "https://proofpulse-eta.vercel.app",
    image: "/projects/proofpulse.png",
    imageAlt: "ProofPulse investigation screen",
    focus: "Wallet flows, with the source record",
    details: ["Nansen cohort and wallet data", "Direction, confidence, and risk kept separate"],
    tone: "violet",
    visual: "swap",
    metric: "NANSEN",
  },
  {
    index: "03",
    name: "Chaos Ecosystem",
    type: "ARC TESTNET",
    summary: "Four Arc testnet apps on one wallet: an onchain profile, USDC bounties, a marketplace escrow, and a CCTP bridge.",
    stack: ["Solidity", "TypeScript", "wagmi"],
    href: "https://github.com/mrchaosdev/Chaos-ecosystem",
    live: "https://chaos-ecosystem.vercel.app",
    image: "/projects/ecosystem.png",
    imageAlt: "Chaos Ecosystem app switcher",
    focus: "Profile, bounties, marketplace, bridge",
    details: ["ChaosID profile", "USDC bounty board and marketplace escrow"],
    tone: "pink",
    visual: "radar",
    metric: "ARC TESTNET",
  },
  {
    index: "04",
    name: "EoS",
    type: "ONCHAIN OBSERVE",
    summary: "Paste a Robinhood Chain testnet address. EoS reads the balance and recent activity live, runs a fixed set of signals, and can record the observation onchain.",
    stack: ["Next.js", "TypeScript"],
    href: "https://github.com/mrchaosdev/eos",
    live: "https://web-puce-beta-66.vercel.app",
    image: "/projects/eos-home.jpg",
    imageAlt: "EoS homepage for observing a Robinhood Chain testnet address",
    focus: "Address in, live chain data out",
    details: ["Balance, nonce, and activity from the testnet", "Signals with the rule that triggered them", "Observations can be recorded onchain"],
    tone: "violet",
    visual: "radar",
    metric: "ROBINHOOD TESTNET",
  },
];

export const web2Projects: Project[] = [
  {
    index: "01",
    name: "Nhịp",
    type: "TASK APP",
    summary: "A personal task app for the phone. Jobs can sit on specific days, carry a price, and stay on the device when there is no network.",
    stack: ["TypeScript"],
    href: "https://github.com/mrchaosdev/nhip-task-manager",
    live: "https://task-manager-six-iota-76.vercel.app",
    image: "/projects/nhip.png",
    imageAlt: "Nhịp task app, today view",
    focus: "Today, calendar, price, offline",
    details: ["Installs to the phone home screen", "Per-day jobs, deposits, and what is still unpaid", "Today, upcoming, calendar, and kanban"],
    tone: "blue",
    visual: "dashboard",
    metric: "OFFLINE",
    featured: true,
  },
  {
    index: "02",
    name: "Chaos UI",
    type: "COMPONENTS",
    summary: "A React component library: motion, backgrounds, sections, and templates, with a preview for each one.",
    stack: ["React", "TypeScript", "GSAP"],
    href: "https://github.com/mrchaosdev/React",
    live: "https://reactui-gray.vercel.app",
    image: "/projects/chaos-ui.png",
    imageAlt: "Chaos UI component library homepage",
    focus: "97 components, 10 sections, 4 templates",
    details: ["Preview and source for each component"],
    tone: "violet",
    visual: "dashboard",
    metric: "COMPONENT LIBRARY",
  },
  {
    index: "03",
    name: "Dlicom Attack",
    type: "BROWSER GAME",
    summary: "A browser auto-battler. You build a Dili, draft skills, and clear four chapters.",
    stack: ["React", "TypeScript"],
    href: "https://github.com/mrchaosdev/Dlicom-go",
    live: "https://dlicom-attack.vercel.app",
    image: "/projects/dlicom.png",
    imageAlt: "Dlicom Attack game homepage",
    focus: "Four chapters, skill drafts",
    details: ["Playable in the browser"],
    tone: "cyan",
    visual: "game",
    metric: "PHASER",
  },
];

export const projects = web3Projects;

export const archiveProjects: Project[] = [
  {
    index: "04",
    name: "Dlicom Attack",
    type: "GAME / INTERACTIVE",
    summary: "A browser auto-battle roguelite. Build your Dili, draft skills and fight through four chapters of a corrupted social network.",
    stack: ["React", "Phaser 3", "Zustand"],
    href: "https://github.com/mrchaosdev/Dlicom-go",
    live: "https://dlicom-attack.vercel.app",
    image: "/projects/dlicom.png",
    imageAlt: "Dlicom Attack live game homepage featuring Dili and the first playable chapter",
    focus: "A small hero with unreasonable firepower",
    details: ["Skill drafting and seeded combat", "Four playable chapters"],
    tone: "violet",
    visual: "game",
    metric: "BROWSER GAME",
  },
];

export type Capability = { icon: IconType; code: string; title: string; body: string; signal: string; };

export const capabilities: Capability[] = [
  {
    icon: SiDotnet,
    code: "01 / WEB2 CORE",
    title: "Fullstack Web2 systems",
    body: "Product interfaces backed by .NET APIs, PostgreSQL data models, admin flows and the boring stability real users need.",
    signal: "DATABASE -> API -> UI",
  },
  {
    icon: SiWalletconnect,
    code: "02 / WEB3 FRONTEND",
    title: "On-chain UX",
    body: "Wallet flows, swaps, NFT products and protocol dashboards translated into clear screens and confident actions.",
    signal: "CHAIN -> ACTION",
  },
  {
    icon: SiReact,
    code: "03 / CHAOS LAYER",
    title: "Web3 to Web2 translation",
    body: "I turn crypto-native complexity into interfaces that feel familiar, fast and trustworthy for Web2 users.",
    signal: "PROTOCOL -> PRODUCT",
  },
];

export const skillNodes = [
  { label: "NEXT", icon: "Next.js", x: "50%", y: "6%" },
  { label: "REACT", icon: "React", x: "78%", y: "14%" },
  { label: "TS", icon: "TypeScript", x: "94%", y: "38%" },
  { label: "WAGMI", icon: "wagmi", x: "92%", y: "63%" },
  { label: "ETH", icon: "Ethereum", x: "72%", y: "87%" },
  { label: ".NET", icon: ".NET 8", x: "50%", y: "94%" },
  { label: "SQL", icon: "PostgreSQL", x: "28%", y: "87%" },
  { label: "GSAP", icon: "GSAP", x: "8%", y: "63%" },
  { label: "IPFS", icon: "IPFS", x: "6%", y: "38%" },
  { label: "AI", icon: "AI", x: "22%", y: "14%" },
];

export const langLoopItems = ["TYPESCRIPT", ".NET 8", "SOLIDITY", "NODE.JS", "PYTHON"];

export const libLoopItems = [
  "NEXT.JS", "REACT", "POSTGRESQL", "TAILWIND", "VERCEL",
  "WAGMI", "ETHEREUM", "IPFS", "WALLETCONNECT", "GSAP", "WEBGL", "THREE.JS", "AI",
];

export const themeWorlds = [
  {
    eyebrow: "WEB3 / DARK THEME",
    title: "Protocol-native chaos",
    body: "Wallets, contracts, tokens, chain state and ownership logic live here. Powerful, but too raw for most users.",
    stack: ["wagmi", "Ethereum", "Solidity", "IPFS"],
    mode: "web3",
  },
  {
    eyebrow: "WEB2 / LIGHT THEME",
    title: "Product-native clarity",
    body: "Dashboards, admin flows, APIs and clean interfaces live here. Familiar patterns, fast decisions, lower friction.",
    stack: [".NET 8", "PostgreSQL", "Vercel", "i18next"],
    mode: "web2",
  },
];

export const bridgeStack = ["Next.js", "React", "TypeScript", "GSAP"];
