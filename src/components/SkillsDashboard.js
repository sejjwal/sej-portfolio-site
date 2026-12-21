"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { skillGroups } from "../data/portfolio";

export default function SkillsDashboard() {
  const [sel, setSel] = useState(skillGroups[0].items[0]);
  const group = skillGroups.find((g) => g.items.includes(sel));
  return (
    <div className="skills-dash reveal reveal-stagger">
      <div className="skills-cols">
        {skillGroups.map((g) => (
          <div key={g.group} className="skill-col">
            <h3>{g.group}</h3>
            <div className="skill-tags">
              {g.items.map((it) => (
              <button key={it.name} className={sel === it ? "chip on" : "chip"} onClick={() => setSel(it)} aria-pressed={sel === it}>{it.name}{it.verification && <span className="verify-mark" aria-label="needs verification">*</span>}</button>
              ))}
            </div>
          </div>
        ))}
      </div>
      <aside className="skill-detail" aria-live="polite">
        <span className="eyebrow">{group?.group}</span>
        <h3>{sel.name}</h3>
        {sel.verification && <span className="verify-note">VERIFY DETAILS BEFORE PUBLISHING</span>}
        <p>{sel.note}</p>
        <div className="evidence-title">EVIDENCE</div>
        {sel.evidence.length ? (
          <ul>{sel.evidence.map((e) => <li key={e.label}>{e.href ? <Link href={e.href}>{e.label} <ArrowUpRight size={13} /></Link> : <span>{e.label}</span>}</li>)}</ul>
        ) : <p className="muted">Academic practice; no linked project.</p>}
      </aside>
    </div>
  );
}
