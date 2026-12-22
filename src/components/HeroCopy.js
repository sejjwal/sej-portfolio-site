"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, FileText, Github, Linkedin } from "lucide-react";
import { profile } from "../data/portfolio";

export default function HeroCopy() {
  const [text, setText] = useState("");
  useEffect(() => {
    const words = profile.roles;
    let w = 0, i = 0, del = false, timer;
    const tick = () => {
      i += del ? -1 : 1; setText(words[w].slice(0, i));
      let d = del ? 40 : 85;
      if (!del && i === words[w].length) { del = true; d = 1700; } else if (del && i === 0) { del = false; w = (w + 1) % words.length; d = 350; }
      timer = setTimeout(tick, d);
    };
    timer = setTimeout(tick, 500);
    return () => clearTimeout(timer);
  }, []);
  return (
    <div className="hero-copy">
      <div className="status-pill"><span className="pulse" /> {profile.availability.toUpperCase()}</div>
      <p className="hero-kicker">HELLO, WORLD. I&apos;M</p>
      <h1 className="glitch hero-name" data-text={profile.name.toUpperCase()}>{profile.name.toUpperCase()}</h1>
      <div className="hero-role"><span className="prompt">root@portfolio:~#</span> whoami</div>
      <h2 className="hero-headline"><span>{profile.title}</span></h2>
      <p className="hero-focus"><span>focus@portfolio:~#</span> {text}<i>_</i></p>
      <p className="hero-description">{profile.tagline}</p>
      <div className="hero-actions">
        <Link className="button-primary" href="/cyber-lab">Enter ~/cyber-lab <ArrowUpRight size={16} /></Link>
        <Link className="button-ghost" href="/resume"><FileText size={16} /> View Resume</Link>
      </div>
      <div className="hero-socials">
        <a href={profile.github} target="_blank" rel="noreferrer"><Github size={16} /> GitHub</a>
        <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={16} /> LinkedIn</a>
      </div>
    </div>
  );
}
