"use client";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { FileText, Activity, Scale, Network, FolderOpen } from "lucide-react";
import SocLab from "./SocLab";
import RiskSim from "./RiskSim";
import NetworkMap from "./NetworkMap";
import { roadmap } from "../data/portfolio";

const TABS = [["soc", "SOC monitoring", Activity], ["grc", "GRC risk register", Scale], ["network", "Network analysis", Network], ["reports", "Reports & docs", FolderOpen]];

export default function LabTabs() {
  const router = useRouter();
  const tab = useSearchParams().get("tab") || "soc";
  const current = TABS.some(([k]) => k === tab) ? tab : "soc";
  return (
    <>
      <div className="tabs" role="tablist">
        {TABS.map(([k, label, Icon]) => (
          <button key={k} role="tab" aria-selected={current === k} className={current === k ? "tab on" : "tab"} onClick={() => router.replace(`/cyber-lab?tab=${k}`, { scroll: false })}><Icon size={15} /> {label}</button>
        ))}
      </div>
      {current === "soc" && <SocLab />}
      {current === "grc" && <RiskSim />}
      {current === "network" && <NetworkMap />}
      {current === "reports" && (
        <div className="lab-grid">
          <section className="panel">
            <header className="panel-head"><h3>Published artefacts</h3></header>
            <ul className="doc-list">
              <li><FileText size={16} /><div><b>security_alerts.json</b><small>Alert output of the Security Log Analyzer on its sample log.</small></div><a className="btn" href="/sample/security_alerts.json" download>Download</a></li>
              <li><FileText size={16} /><div><b>login_events.csv</b><small>Normalised authentication events exported by the analyzer.</small></div><a className="btn" href="/sample/login_events.csv" download>Download</a></li>
              <li><FileText size={16} /><div><b>auth.log (sample)</b><small>Input log used by the tool and by the SOC lab.</small></div><a className="btn" href="/sample/auth.log" download>Download</a></li>
              <li><FileText size={16} /><div><b>Case study: Security Log Analyzer</b><small>Problem, architecture, methodology, findings.</small></div><Link className="btn" href="/projects/security-log-analyzer">Read</Link></li>
              <li><FileText size={16} /><div><b>Case study: GRC Risk Assessment</b><small>Scoring method and control mapping.</small></div><Link className="btn" href="/projects/grc-risk-assessment">Read</Link></li>
            </ul>
          </section>
          <section className="panel">
            <header className="panel-head"><h3>Roadmap</h3><span className="muted">not yet published</span></header>
            {roadmap.map((r) => (
              <div key={r.title} className="road"><span className="pill warn">{r.status}</span><b>{r.title}</b><small>{r.skill}</small><p>{r.text}</p></div>
            ))}
            <p className="note">These will be published with real findings once completed; nothing is shown here until it exists.</p>
          </section>
        </div>
      )}
    </>
  );
}
