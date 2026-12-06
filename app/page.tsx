"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { RibbonFieldBackground } from "@designcodeio/threeui/components/RibbonFieldBackground";
import EvilEye from "@/components/EvilEye";
import {
  ArrowDown,
  ArrowDownRight,
  ArrowUpRight,
  Check,
  Copy,
  Menu,
  Pause,
  Play,
  X,
} from "lucide-react";
import { contactLinks } from "@/components/data";
import SelectedWork from "@/components/SelectedWork";
import { StackIcon } from "@/components/ui/StackIcon";
import Web3Orbit from "@/components/Web3Orbit";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const web3Stack = ["Ethereum", "Solidity", "wagmi", "WalletConnect", "React", "Next.js", "TypeScript"];
const web2Stack = ["React", "TypeScript", "Next.js", "GSAP"];

function FlowPattern({ className = "" }: { className?: string }) {
  return (
    <svg
      className={`flow-pattern ${className}`}
      viewBox="0 0 500 500"
      fill="none"
      aria-hidden="true"
    >
      {Array.from({ length: 23 }, (_, i) => (
        <ellipse
          key={i}
          cx="250"
          cy="250"
          rx={55 + i * 7}
          ry={115 + i * 4}
          transform={`rotate(${i * 7} 250 250)`}
        />
      ))}
    </svg>
  );
}

function Portrait({ dark }: { dark: boolean }) {
  return (
    <div className="identity-world">
      <div className="identity-watermark" aria-hidden="true">
        C.
      </div>
      <div className="portrait-halo" aria-hidden="true">
        <span className="halo-satellite" />
      </div>
      <div className={`portrait-cutout ${dark ? "portrait-web3" : "portrait-web2"}`}>
        <Image src={dark ? "/chaos-avatar-depth-cutout.png" : "/chaos-avatar-cutout.png"} alt="Chaos — developer and maker" fill priority sizes="(max-width: 760px) 100vw, 55vw" />
      </div>
      <span className="portrait-spark spark-one" aria-hidden="true">✳</span>
      <span className="portrait-spark spark-two" aria-hidden="true">+</span>
      <div className="identity-label label-top">
        <i />
        <span>
          {dark ? "CHAOSPAY / EOS" : "NHỊP / CHAOS UI"}<strong>{dark ? "WEB3" : "WEB2"}</strong>
        </span>
      </div>
      <div className="identity-label label-bottom">
        <span>
          {dark ? "ECOSYSTEM" : "DLICOM"}<strong>{dark ? "ARC TESTNET" : "BROWSER GAME"}</strong>
        </span>
        <span className="identity-cross">+</span>
      </div>
    </div>
  );
}


let fallbackDark = false;
function readTheme() {
  try {
    return localStorage.getItem("chaos-theme") === "dark";
  } catch {
    return fallbackDark;
  }
}
function subscribeTheme(notify: () => void) {
  window.addEventListener("storage", notify);
  window.addEventListener("chaos-theme-change", notify);
  return () => {
    window.removeEventListener("storage", notify);
    window.removeEventListener("chaos-theme-change", notify);
  };
}
const serverTheme = () => false;

export default function Home() {
  const dark = useSyncExternalStore(subscribeTheme, readTheme, serverTheme);
  const root = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const [menu, setMenu] = useState(false);
  const [copyState, setCopyState] = useState("");
  const copyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimer.current) clearTimeout(copyTimer.current);
    };
  }, []);
  useEffect(() => {
    document.documentElement.dataset.appearance = dark ? "dark" : "light";
    document.documentElement.dataset.world = dark ? "web3" : "web2";
  }, [dark]);
  useEffect(() => {
    document.documentElement.dataset.motion = paused ? "paused" : "playing";
  }, [paused]);
  useEffect(() => {
    const node = root.current;
    if (!node || paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const move = (event: PointerEvent) => {
      node.style.setProperty("--ui-x", ((event.clientX / window.innerWidth) - 0.5).toFixed(3));
      node.style.setProperty("--ui-y", ((event.clientY / window.innerHeight) - 0.5).toFixed(3));
    };
    window.addEventListener("pointermove", move);
    return () => {
      window.removeEventListener("pointermove", move);
      node.style.removeProperty("--ui-x");
      node.style.removeProperty("--ui-y");
    };
  }, [paused]);
  useGSAP(
    () => {
      if (paused) return;
      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        gsap
          .timeline({ defaults: { ease: "power3.out" } })
          .from(".eyebrow", { y: 15, opacity: 0, duration: 0.6 })
          .from(
            ".headline-line > span",
            { yPercent: 115, rotate: 3, duration: 1.05, stagger: 0.13 },
            "-=.3",
          )
          .from(
            ".hero-intro, .hero-detail, .hero-buttons",
            { y: 20, opacity: 0, duration: 0.7, stagger: 0.1 },
            "-=.6",
          );
        gsap.utils
          .toArray<HTMLElement>(
            ".studio-section-heading, .project-story, .repo-index, .about-text, .contact-inner",
          )
          .forEach((element) => {
            gsap.from(element, {
              y: 45,
              opacity: 0,
              duration: 0.85,
              scrollTrigger: { trigger: element, start: "top 92%", once: true },
            });
          });
        gsap.to(".identity-watermark", {
          y: -85,
          ease: "none",
          scrollTrigger: {
            trigger: ".studio-hero",
            start: "top top",
            end: "bottom top",
            scrub: 0.8,
          },
        });
      });
      return () => media.revert();
    },
    { scope: root, dependencies: [paused], revertOnUpdate: true },
  );
  useEffect(() => {
    const close = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenu(false);
    };
    document.addEventListener("keydown", close);
    return () => document.removeEventListener("keydown", close);
  }, []);
  const toggleTheme = () => {
    const next = !dark;
    fallbackDark = next;
    try {
      localStorage.setItem("chaos-theme", next ? "dark" : "light");
    } catch {
      /* Keep in-memory preference. */
    }
    window.dispatchEvent(new Event("chaos-theme-change"));
  };
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contactLinks.email);
      setCopyState("Email copied");
    } catch {
      setCopyState("Copy unavailable — use the email link");
    }
    if (copyTimer.current) clearTimeout(copyTimer.current);
    copyTimer.current = setTimeout(() => setCopyState(""), 3500);
  };
  const activeStack = dark ? web3Stack : web2Stack;

  return (
    <div className={`studio ${dark ? "web3-world" : "web2-world"}`} ref={root}>
      {dark && <div className="page-eye-bg" aria-hidden="true">
        <EvilEye
          eyeColor="#8b5cff"
          intensity={1.52}
          pupilSize={0.64}
          irisWidth={0.24}
          glowIntensity={0.46}
          scale={0.92}
          noiseScale={1.25}
          pupilFollow={1.15}
          flameSpeed={0.55}
          backgroundColor="#05020b"
          light={false}
          followMode="viewport"
          paused={paused}
        />
      </div>}
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <header className="studio-nav-shell">
        <div className="studio-nav wrap">
          <a className="studio-brand" href="#top" aria-label="Chaosdev home">
            <span className="brand-mark" aria-hidden="true">
              <Image src="/chaos-mark.png" alt="" width={48} height={48} priority />
            </span>
            <span className="brand-copy">
              <b>CHAOS</b>
              <small>{dark ? "WEB3" : "WEB2"}</small>
            </span>
          </a>
          <nav
            id="primary-navigation"
            className={menu ? "studio-links is-open" : "studio-links"}
            aria-label="Main navigation"
          >
            <a href="#work" onClick={() => setMenu(false)}><span>01</span>Work</a>
            <a href="#about" onClick={() => setMenu(false)}><span>02</span>About</a>
            <a href="#stack" onClick={() => setMenu(false)}><span>03</span>Stack</a>
            <a href="#contact" onClick={() => setMenu(false)}><span>04</span>Contact</a>
          </nav>
          <div className="nav-tools">
            <span className="nav-status">
              <i />
              <span><small>SHOWING</small>{dark ? "WEB3" : "WEB2"}</span>
            </span>
            <div className="nav-controls">
              <button
                className="icon-button motion-toggle"
                onClick={() => setPaused(!paused)}
                aria-label={paused ? "Resume animations" : "Pause animations"}
              >
                {paused ? <Play size={14} /> : <Pause size={14} />}
              </button>
              <button
                className={`world-toggle ${dark ? "is-web3" : "is-web2"}`}
                onClick={toggleTheme}
                aria-label={`Switch to ${dark ? "Web2" : "Web3"}`}
                aria-pressed={dark}
              >
                <span className="world-toggle-option">WEB2</span>
                <span className="world-toggle-option">WEB3</span>
                <span className="world-toggle-thumb" aria-hidden="true" />
              </button>
              <button
                className="icon-button mobile-menu"
                onClick={() => setMenu(!menu)}
                aria-controls="primary-navigation"
                aria-expanded={menu}
                aria-label={menu ? "Close menu" : "Open menu"}
              >
                {menu ? <X size={19} /> : <Menu size={19} />}
              </button>
            </div>
          </div>
        </div>
      </header>
      <main id="main">
        <section className="studio-hero wrap" id="top">
          <div className="hero-text">
            <div className="eyebrow">
              <span className="signal-dot" /> {dark ? "WEB3" : "WEB2"}
            </div>
            <h1>
              <span className="headline-line">
                <span>{dark ? "CHAOSPAY." : "WEB2."}</span>
              </span>
              <span className="headline-line">
                <span>{dark ? "PROOFPULSE." : "NHỊP."}</span>
              </span>
              <span className="headline-line headline-accent">
                <span>{dark ? "EOS." : "CHAOS UI."}</span>
              </span>
              <span className="headline-line">
                <span>{dark ? "ECOSYSTEM." : "DLICOM."}</span>
              </span>
            </h1>
            <p className="hero-intro">
              {dark
                ? "Four public Web3 builds. The switch up top turns on the Web2 ones."
                : "Three public Web2 builds. The switch up top turns on the Web3 ones."}
            </p>
            <p className="hero-detail">
              {dark
                ? "USDC payments, a wallet-flow lookup, an address observer on Robinhood testnet, and an Arc testnet app."
                : "A phone task app, a React component library, and a browser game."}
            </p>
            <div className="hero-buttons">
              <a className="studio-button primary" href="#work">
                See the builds <ArrowDownRight size={18} />
              </a>
              <a className="plain-link" href={`mailto:${contactLinks.email}`}>
                Let’s talk <ArrowUpRight size={17} />
              </a>
            </div>
            <div className="hero-footnote">
              <span className="handwritten">Source is on GitHub.</span>
              <span className="note-line" />
              <span className="tiny-label">
                SCROLL TO EXPLORE <ArrowDown size={13} />
              </span>
            </div>
          </div>
          <Portrait dark={dark} />
        </section>
        <SelectedWork web3={dark} />
        <section className="stack-system wrap" id="stack">
          <div className="stack-system-heading">
            <span className="tiny-label">{dark ? "WEB3" : "WEB2"}</span>
            <h2>Used on these builds.</h2>
            <p>{dark ? "ChaosPay, ProofPulse, EoS, Chaos Ecosystem." : "Nhịp, Chaos UI, Dlicom."}</p>
          </div>
          <div className="stack-primary">
            {activeStack.map((item, index) => (
              <span className="stack-chip" key={item}>
                <i>{String(index + 1).padStart(2, "0")}</i>
                <StackIcon name={item} />
                <b>{item}</b>
              </span>
            ))}
          </div>
        </section>
        <section className="studio-about section-space" id="about">
          <div className="wrap about-grid">
            <div className={`about-art ${dark ? "web3-about-art" : ""}`}>
              {dark ? <Web3Orbit paused={paused} /> : <FlowPattern />}
              <span className="about-art-label">{dark ? "ARC / WALLETS" : "APPS / INTERFACES"}</span>
            </div>
            <div className="about-text">
              <span className="tiny-label">{dark ? "WEB3" : "WEB2"}</span>
              <h2>
                {dark ? "Screens for wallets and contracts." : "Apps, a component library, a game."}
              </h2>
              <p>
                {dark
                  ? "I’m Chaos. The public Web3 work on this page is ChaosPay, ProofPulse, EoS, and Chaos Ecosystem."
                  : "Same person. Nhịp, Chaos UI, and Dlicom Attack are the public Web2 builds."}
              </p>
              <p>
                GitHub is linked on each project. Private repos are not listed here.
              </p>
              <a
                className="plain-link"
                href={contactLinks.github}
                target="_blank"
                rel="noreferrer"
              >
                GitHub <ArrowUpRight size={17} />
              </a>
            </div>
          </div>
        </section>
        <section className="studio-contact wrap" id="contact">
          <div className="contact-inner">
            <div className="threeui-ribbon" aria-hidden="true">
              <RibbonFieldBackground
                speed={paused ? 0 : 0.4}
                hue={45}
                saturation={0.7}
                pointerAmount={paused ? 0 : 0.7}
              />
            </div>
            <FlowPattern className="contact-pattern" />
            <span className="tiny-label">
              {dark ? "WEB3" : "WEB2"}
            </span>
            <h2>
              {dark ? "A wallet or payment screen?" : "An app or an interface?"}
              <br />
              <span>Email me.</span>
            </h2>
            <div className="contact-actions">
              <a
                href={`mailto:${contactLinks.email}`}
                className="studio-button primary"
              >
                Say hello <ArrowUpRight size={19} />
              </a>
              <a
                className="contact-email"
                href={`mailto:${contactLinks.email}`}
              >
                {contactLinks.email}
              </a>
              <button
                className="icon-button copy-button"
                onClick={copyEmail}
                aria-label="Copy email address"
              >
                {copyState === "Email copied" ? (
                  <Check size={18} />
                ) : (
                  <Copy size={18} />
                )}
              </button>
            </div>
            <p className="copy-status" role="status">
              {copyState}
            </p>
          </div>
        </section>
      </main>
      <footer className="studio-footer wrap">
        <a className="studio-brand footer-brand" href="#top" aria-label="Chaosdev home">
          <span className="brand-mark" aria-hidden="true"><Image src="/chaos-mark.png" alt="" width={40} height={40} /></span>
          <span className="brand-copy"><b>CHAOS</b><small>DEVELOPER / MAKER</small></span>
        </a>
        <span>© {new Date().getFullYear()} Chaos</span>
        <div>
          <a href={contactLinks.github} target="_blank" rel="noreferrer">
            GitHub <ArrowUpRight size={13} />
          </a>
          <a href={contactLinks.x} target="_blank" rel="noreferrer">
            X / Twitter <ArrowUpRight size={13} />
          </a>
          <a href="/credits">Credits</a>
          <a href="#top">Back to top ↑</a>
        </div>
      </footer>
    </div>
  );
}
