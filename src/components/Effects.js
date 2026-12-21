"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowUp } from "lucide-react";
import KaliDragonArt from "./KaliDragonArt";

export function RevealEffects() {
  const pathname = usePathname();
  useEffect(() => {
    document.querySelectorAll(".reveal-stagger").forEach((group) => {
      Array.from(group.children).forEach((child, index) => {
        child.style.setProperty("--reveal-order", Math.min(index, 5));
      });
    });
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: 0.1 });
    document.querySelectorAll(".reveal:not(.armed)").forEach((el) => { el.classList.add("armed"); io.observe(el); });
    return () => io.disconnect();
  }, [pathname]);
  return null;
}

export function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > 700);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <button className={show ? "to-top show" : "to-top"} aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
      <ArrowUp size={18} />
    </button>
  );
}

const BOOT_MESSAGES = [
  "$ init --profile sejjwal",
  "[ OK ] loading security workspace",
  "[ OK ] assembling dragon codeform",
  "[ READY ] portfolio online",
];

const LOADER_DURATION = 4450;

function getLoaderProgress(elapsed) {
  const phases = [
    { start: 0, end: 900, from: 0, to: 8 },
    { start: 900, end: 2550, from: 8, to: 54 },
    { start: 2550, end: 3750, from: 54, to: 82 },
    { start: 3750, end: LOADER_DURATION, from: 82, to: 100 },
  ];
  const phase = phases.find(({ end }) => elapsed < end) || phases[phases.length - 1];
  const fraction = Math.max(0, Math.min(1, (elapsed - phase.start) / (phase.end - phase.start)));
  const eased = 1 - (1 - fraction) ** 2;
  return Math.min(100, Math.floor(phase.from + (phase.to - phase.from) * eased));
}

export function Loader() {
  const [progress, setProgress] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(false);
      return undefined;
    }

    const startedAt = performance.now();
    let progressTimer;
    let leaveTimer;
    let removeTimer;

    progressTimer = window.setInterval(() => {
      const nextElapsed = performance.now() - startedAt;
      const nextProgress = getLoaderProgress(nextElapsed);
      setElapsed(nextElapsed);
      setProgress(nextProgress);

      if (nextElapsed >= LOADER_DURATION) {
        window.clearInterval(progressTimer);
        leaveTimer = window.setTimeout(() => setLeaving(true), 120);
        removeTimer = window.setTimeout(() => setVisible(false), 480);
      }
    }, 40);

    return () => {
      window.clearInterval(progressTimer);
      if (leaveTimer) window.clearTimeout(leaveTimer);
      if (removeTimer) window.clearTimeout(removeTimer);
    };
  }, []);

  if (!visible) return null;

  const messageCount = elapsed < 250 ? 0 : elapsed < 2850 ? 1 : elapsed < 3200 ? 2 : elapsed < 3550 ? 3 : BOOT_MESSAGES.length;

  return (
    <div className={leaving ? "intro-loader leaving" : "intro-loader"} role="status" aria-label="Loading portfolio">
      <div className="intro-scanline" aria-hidden="true" />
      <div className="intro-content">
        <div className="intro-dragon-stage">
          {elapsed >= 900 && <KaliDragonArt animated className="intro-dragon" ariaLabel="Kali Linux dragon assembling from code" />}
        </div>
        <div className="intro-terminal" aria-hidden="true">
          {BOOT_MESSAGES.slice(0, messageCount).map((message) => <span key={message}>{message}</span>)}
        </div>
        <div className="intro-progress-row">
          <span>INITIALIZING</span>
          <span className="intro-percent">{progress}%</span>
        </div>
        <div className="intro-progress-track" role="progressbar" aria-label="Portfolio loading progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress}>
          <span className="intro-progress-fill" style={{ width: `${progress}%` }} />
        </div>
      </div>
    </div>
  );
}
