"use client";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Terminal as TerminalIcon } from "lucide-react";
import { profile, skillGroups, certifications } from "../data/portfolio";
import { caseStudies } from "../data/caseStudies";
import { SAMPLE_LOG } from "../lib/sampleLog";
import { detectThreats, parseLog, summarize } from "../lib/analyzer";
import { RISKS_SORTED } from "../lib/riskView";
import { beep, isSoundOn, setSound } from "../lib/sound";

const BANNER = [
  { type: "input", text: "whoami" },
  { type: "output", text: "sejjwal" },
  { type: "input", text: "nmap -sV target.local" },
  { type: "output", text: "22/tcp open  ssh   OpenSSH 9.2p1\n80/tcp open  http  nginx 1.24.0" },
  { type: "system", text: "# sample output · no scan executed" },
];
const ROUTES = { "~": "/", "/": "/", about: "/#about", skills: "/#skills", projects: "/#projects", certs: "/#certs", contact: "/#contact", "cyber-lab": "/cyber-lab", "cyber-lab/soc": "/cyber-lab?tab=soc", "cyber-lab/grc": "/cyber-lab?tab=grc", "cyber-lab/network": "/cyber-lab?tab=network", "cyber-lab/reports": "/cyber-lab?tab=reports", ...Object.fromEntries(caseStudies.map((c) => [`projects/${c.slug}`, `/projects/${c.slug}`])) };
const NAMES = ["help", "whoami", "ls", "cd", "cat", "about", "skills", "projects", "certs", "education", "contact", "nmap", "analyze", "risk", "hack", "resume", "github", "linkedin", "sound", "history", "neofetch", "sudo", "clear"];

export default function Terminal({ compact = false } = {}) {
  const router = useRouter();
  const [command, setCommand] = useState("");
  const [lines, setLines] = useState(BANNER);
  const [past, setPast] = useState([]);
  const [cursor, setCursor] = useState(-1);
  const bodyRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => { if (bodyRef.current) bodyRef.current.scrollTop = bodyRef.current.scrollHeight; }, [lines]);

  const cmds = {
    help: () => "whoami                 show portfolio identity\nnmap -sV target.local  display simulated sample output (no scan)\nanalyze                inspect sample SSH logs\nrisk                   view sample GRC risks\nhack                   trigger the local attack-wave visual\nhelp, projects, skills, resume, contact, clear",
    whoami: () => `${profile.handle} — ${profile.role}`,
    about: () => `${profile.name} — ${profile.role}\n${profile.about}`,
    skills: () => skillGroups.map((g) => `[${g.group}]\n  ${g.items.map((i) => i.name).join(" · ")}`).join("\n"),
    projects: () => caseStudies.map((c, i) => `0${i + 1}  ${c.title} — ${c.domain}\n    cd projects/${c.slug}`).join("\n"),
    certs: () => certifications.map((c) => `• ${c.name}`).join("\n"),
    education: () => `${profile.education.degree}\n${profile.education.school}\n${profile.education.years}`,
    contact: () => `Email:    ${profile.email}\nGitHub:   ${profile.github}\nLinkedIn: ${profile.linkedin}`,
    ls: () => "about/  skills/  projects/  cyber-lab/  certs/  contact/  resume.pdf",
    neofetch: () => `${profile.handle}@portfolio\n----------------\nRole:   ${profile.role}\nUni:    ${profile.education.school}\nStack:  Next.js · React · three.js\nLabs:   SOC · GRC · Network\nTheme:  kali-dark`,
    cd: (arg) => {
      const key = (arg || "~").replace(/^\.?\/?~?\/?/, "").replace(/\/$/, "") || "~";
      const dest = ROUTES[key];
      if (!dest) return `cd: ${arg}: No such directory. Try: ls`;
      router.push(dest); return `→ ${dest}`;
    },
    cat: (arg) => {
      if (arg === "resume.pdf" || arg === "resume") { window.open(profile.resume, "_blank", "noopener"); return "Opening resume.pdf …"; }
      const c = caseStudies.find((x) => arg?.endsWith(x.slug));
      return c ? `${c.title}\n${c.tagline}\nRepo: ${c.repo}` : `cat: ${arg || ""}: No such file`;
    },
    analyze: () => {
      const ev = parseLog(SAMPLE_LOG); const al = detectThreats(ev); const s = summarize(ev);
      return `SECURITY LOG ANALYZER - MINI SIEM\nTotal events: ${s.total}\nFailed-login source IPs: ${s.perIp.length}\nSecurity alerts: ${al.length}\n` + al.map((a) => `\n[${a.severity}] ${a.ip}\nAlert: ${a.alert}\nFailed attempts: ${a.failed_attempts}\nTime window: ${a.time_window}`).join("\n") + "\n\nFull dashboard: cd cyber-lab/soc";
    },
    risk: () => RISKS_SORTED.slice(0, 4).map((r) => `${r.id}  ${r.score}/25 ${r.band.padEnd(8)} ${r.asset}: ${r.threat}`).join("\n") + "\n\nSimulator: cd cyber-lab/grc",
    nmap: () => "SIMULATED SAMPLE OUTPUT\n22/tcp open  ssh   OpenSSH 9.2p1\n80/tcp open  http  nginx 1.24.0\nNo network scan was executed.",
    hack: () => { window.dispatchEvent(new Event("sejjwal:attack")); document.getElementById("home")?.scrollIntoView({ behavior: "smooth" }); return "Simulated attack wave triggered. No network traffic was sent."; },
    sound: (arg) => { if (arg === "on") { setSound(true); setTimeout(() => beep(880, 0.08), 20); return "sound: on"; } if (arg === "off") { setSound(false); return "sound: off"; } return `sound is ${isSoundOn() ? "on" : "off"}. Usage: sound on|off`; },
    history: () => past.map((p, i) => `${i + 1}  ${p}`).join("\n") || "(empty)",
    resume: () => { window.open(profile.resume, "_blank", "noopener"); return "Opening resume.pdf …"; },
    github: () => { window.open(profile.github, "_blank", "noopener"); return "Opening GitHub …"; },
    linkedin: () => { window.open(profile.linkedin, "_blank", "noopener"); return "Opening LinkedIn …"; },
    sudo: () => "Nice try. This is a portfolio, not a shell: nothing here to escalate.",
  };

  function run(e) {
    e.preventDefault();
    const raw = command.trim();
    if (!raw) return;
    const [key, ...rest] = raw.split(/\s+/);
    setPast((p) => [...p, raw]); setCursor(-1); setCommand(""); beep(520);
    if (key === "clear") { setLines([]); return; }
    const fn = cmds[key.toLowerCase()];
    const out = fn ? fn(rest.join(" ")) : `command not found: ${key}. Type "help".`;
    setLines((l) => [...l, { type: "input", text: raw }, { type: "output", text: out }]);
  }

  function onKeyDown(e) {
    if (e.key.length === 1) beep(300 + Math.random() * 200, 0.015, 0.01);
    if (e.key === "ArrowUp" && past.length) { e.preventDefault(); const n = cursor === -1 ? past.length - 1 : Math.max(0, cursor - 1); setCursor(n); setCommand(past[n]); }
    else if (e.key === "ArrowDown" && cursor !== -1) { e.preventDefault(); const n = cursor + 1; if (n >= past.length) { setCursor(-1); setCommand(""); } else { setCursor(n); setCommand(past[n]); } }
    else if (e.key === "Tab") {
      e.preventDefault();
      const parts = command.split(/\s+/);
      const pool = parts.length > 1 && parts[0] === "cd" ? Object.keys(ROUTES) : NAMES;
      const needle = parts[parts.length - 1];
      const hits = pool.filter((n) => n.startsWith(needle));
      if (hits.length === 1) { parts[parts.length - 1] = hits[0]; setCommand(parts.join(" ") + (parts.length === 1 ? " " : "")); }
      else if (hits.length > 1) setLines((l) => [...l, { type: "input", text: command }, { type: "output", text: hits.join("   ") }]);
    }
  }

  return (
    <div className={`terminal-window reveal${compact ? " terminal-compact" : ""}`} onClick={() => inputRef.current?.focus()}>
      <div className="terminal-top">
        <div className="window-dots"><i /><i /><i /></div>
        <span><TerminalIcon size={13} /> root@kali:~</span>
        <span className="terminal-live"><b /> SIMULATED</span>
      </div>
      <div className="terminal-body" ref={bodyRef} aria-label="Kali command-line simulation; no commands are executed">
        {lines.map((item, i) => <pre className={`term-${item.type}`} key={i}>{item.type === "input" ? "root@kali:~$ " : ""}{item.text}</pre>)}
        <form className="terminal-input" onSubmit={run}>
          <label htmlFor="terminal-command"><span>root@kali</span>:<b>~</b>$</label>
          <input id="terminal-command" ref={inputRef} value={command} onChange={(e) => setCommand(e.target.value)} onKeyDown={onKeyDown} autoComplete="off" autoCapitalize="off" spellCheck="false" aria-label="Enter a simulated terminal command" />
        </form>
      </div>
      <div className="terminal-chips">
        {(compact ? ["nmap -sV target.local", "hack"] : ["help", "analyze", "risk", "cd cyber-lab", "hack"]).map((c) => (
          <button key={c} type="button" onClick={(e) => { e.stopPropagation(); setCommand(c); inputRef.current?.focus(); }}>{c}</button>
        ))}
      </div>
    </div>
  );
}
