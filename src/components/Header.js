"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Volume2, VolumeX } from "lucide-react";
import Logo from "./Logo";
import { profile } from "../data/portfolio";
import { beep, loadSoundPref, onSoundChange, setSound } from "../lib/sound";

const links = [["/#home", "Home", "home"], ["/#about", "About", "about"], ["/#education", "Education", "education"], ["/#skills", "Skills", "skills"], ["/#projects", "Projects", "projects"], ["/#lab", "Cyber Lab", "lab"], ["/#certs", "Certifications", "certs"], ["/#contact", "Contact", "contact"]];
const sectionIds = links.map(([, , id]) => id);

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [sound, setSoundState] = useState(false);
  const pendingTargetRef = useRef(null);
  const pendingTimerRef = useRef(null);

  useEffect(() => { setSoundState(loadSoundPref()); return onSoundChange(setSoundState); }, []);
  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const esc = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => { window.removeEventListener("keydown", esc); document.body.style.overflow = ""; };
  }, [open]);
  useEffect(() => {
    if (pathname !== "/") { pendingTargetRef.current = null; setActive(pathname.startsWith("/cyber-lab") ? "lab" : pathname.startsWith("/projects") ? "projects" : ""); return; }
    let frame = 0;
    const updateActiveSection = () => {
      frame = 0;
      const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);
      if (!sections.length) return;
      const marker = Math.max(90, Math.min(window.innerHeight * 0.4, window.innerHeight - 90));
      const pendingTarget = pendingTargetRef.current;
      if (pendingTarget) {
        const target = document.getElementById(pendingTarget.id);
        if (target) {
          const targetBox = target.getBoundingClientRect();
          const reachedTarget = pendingTarget.direction === "down"
            ? targetBox.top <= marker
            : pendingTarget.direction === "up"
              ? targetBox.bottom >= marker
              : true;
          if (!reachedTarget) return;
        }
        pendingTargetRef.current = null;
        if (pendingTimerRef.current) window.clearTimeout(pendingTimerRef.current);
        pendingTimerRef.current = null;
      }
      let current = sections[0].id;
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= marker) current = section.id;
        else break;
      }
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) current = "contact";
      setActive((previous) => previous === current ? previous : current);
    };
    const scheduleUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(updateActiveSection);
    };
    const clearPendingTarget = (event) => {
      if (event.type === "keydown" && !["ArrowDown", "ArrowUp", "PageDown", "PageUp", "Home", "End", " "].includes(event.key)) return;
      pendingTargetRef.current = null;
      if (pendingTimerRef.current) window.clearTimeout(pendingTimerRef.current);
      pendingTimerRef.current = null;
      scheduleUpdate();
    };
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    window.addEventListener("hashchange", scheduleUpdate);
    window.addEventListener("wheel", clearPendingTarget, { passive: true });
    window.addEventListener("touchstart", clearPendingTarget, { passive: true });
    window.addEventListener("keydown", clearPendingTarget);
    scheduleUpdate();
    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      window.removeEventListener("hashchange", scheduleUpdate);
      window.removeEventListener("wheel", clearPendingTarget);
      window.removeEventListener("touchstart", clearPendingTarget);
      window.removeEventListener("keydown", clearPendingTarget);
      if (pendingTimerRef.current) window.clearTimeout(pendingTimerRef.current);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [pathname]);
  useEffect(() => {
    sectionIds.forEach((id) => document.getElementById(id)?.classList.toggle("section-active", pathname === "/" && active === id));
  }, [active, pathname]);

  return (
    <header className="site-header">
      <Link className="brand" href="/" aria-label="Sejjwal home"><span className="brand-mark"><Logo /></span><span>SEJJWAL<span className="brand-dot">.exe</span></span></Link>
      {open && <div className="nav-backdrop" onClick={() => setOpen(false)} />}
      <nav id="site-navigation" className={open ? "nav nav-open" : "nav"} aria-label="Main navigation">
        {links.map(([href, label, id]) => (
          <Link key={id} href={href} className={`${id === "contact" ? "nav-contact" : "nav-link"}${active === id ? " active" : ""}`} onClick={() => {
            const target = document.getElementById(id);
            if (target && pathname === "/") {
              const marker = Math.max(90, Math.min(window.innerHeight * 0.4, window.innerHeight - 90));
              const targetBox = target.getBoundingClientRect();
              const direction = targetBox.top > marker ? "down" : targetBox.bottom < marker ? "up" : "here";
              pendingTargetRef.current = { id, direction };
              if (pendingTimerRef.current) window.clearTimeout(pendingTimerRef.current);
              pendingTimerRef.current = window.setTimeout(() => {
                if (pendingTargetRef.current?.id === id) {
                  pendingTargetRef.current = null;
                  pendingTimerRef.current = null;
                  window.dispatchEvent(new Event("scroll"));
                }
              }, 3500);
            }
            setActive(id);
            setOpen(false);
          }}>
            {label}
          </Link>
        ))}
      </nav>
      <button className="icon-btn" aria-pressed={sound} aria-label={sound ? "Turn terminal sound off" : "Turn terminal sound on"} onClick={() => { setSound(!sound); if (!sound) setTimeout(() => beep(880, 0.08), 20); }}>
        {sound ? <Volume2 size={17} /> : <VolumeX size={17} />}
      </button>
      <button className="mobile-toggle" onClick={() => setOpen(!open)} aria-controls="site-navigation" aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open}>{open ? <X /> : <Menu />}</button>
    </header>
  );
}
