"use client";
import { useEffect, useRef, useState } from "react";
import { Play } from "lucide-react";

const NODES = {
  internet: { x: 70, y: 250, label: "Internet", kind: "cloud", ip: "203.0.113.0/24 (untrusted)", info: "Untrusted network. Source of scans and brute-force attempts." },
  fw: { x: 230, y: 250, label: "Firewall", kind: "shield", ip: "edge-fw-01", info: "Perimeter firewall. Enforces inbound rules and forwards logs to the SIEM." },
  dmz: { x: 420, y: 120, label: "DMZ Web", kind: "server", ip: "10.10.1.10", info: "Public-facing web server in the DMZ. Exposed services increase attack surface." },
  app: { x: 600, y: 250, label: "App Server", kind: "server", ip: "10.20.1.20", info: "Internal application tier. Should only accept traffic from approved sources." },
  db: { x: 790, y: 250, label: "Database", kind: "db", ip: "10.20.2.30", info: "Holds sensitive data. Highest-impact asset in this model." },
  siem: { x: 600, y: 430, label: "SIEM", kind: "eye", ip: "10.30.1.5", info: "Collects logs from firewall and servers and raises alerts." },
  ws1: { x: 400, y: 380, label: "Workstation", kind: "pc", ip: "10.20.3.11", info: "Employee endpoint on the internal LAN." },
  ws2: { x: 400, y: 470, label: "Workstation", kind: "pc", ip: "10.20.3.12", info: "Employee endpoint on the internal LAN." },
};
const EDGES = [["internet", "fw"], ["fw", "dmz"], ["fw", "app"], ["app", "db"], ["ws1", "app"], ["ws2", "app"], ["fw", "siem"], ["dmz", "siem"], ["app", "siem"]];
const SCENARIOS = {
  ssh: { name: "SSH brute force on DMZ host", path: ["internet", "fw", "dmz"], defence: "ssh", blockAt: 1, blocked: "Firewall dropped SSH from the Internet (rule: SSH only via VPN).", reached: "Attacker reached the DMZ host and can keep guessing passwords.", alert: "[HIGH] Repeated failed SSH logins from 203.0.113.45 → 10.10.1.10" },
  lateral: { name: "Lateral movement: DMZ → database", path: ["dmz", "app", "db"], defence: "seg", blockAt: 0, blocked: "Segmentation rule denied DMZ → internal traffic at the DMZ boundary.", reached: "Compromised DMZ host reached the database tier.", alert: "[CRITICAL] DMZ host 10.10.1.10 connecting to database subnet 10.20.2.0/24" },
};
const edgeOn = (a, b, path, upto) => { for (let i = 0; i < upto; i++) if ((path[i] === a && path[i + 1] === b) || (path[i] === b && path[i + 1] === a)) return true; return false; };

export default function NetworkMap() {
  const [scn, setScn] = useState("ssh");
  const [def, setDef] = useState({ ssh: false, seg: false, siem: true });
  const [step, setStep] = useState(-1);
  const [sel, setSel] = useState("fw");
  const [log, setLog] = useState([]);
  const [flash, setFlash] = useState(false);
  const timer = useRef(null);
  const s = SCENARIOS[scn];
  const blocked = def[s.defence];

  useEffect(() => () => clearInterval(timer.current), []);

  function run() {
    clearInterval(timer.current);
    setLog([`> ${s.name}`]); setStep(0); setFlash(false);
    let i = 0;
    timer.current = setInterval(() => {
      const here = s.path[i];
      const end = blocked && i === s.blockAt;
      setLog((l) => [...l, `packet at ${NODES[here].label} (${NODES[here].ip})`]);
      if (end) { clearInterval(timer.current); setLog((l) => [...l, `✖ ${s.blocked}`, def.siem ? "SIEM logged the blocked attempt." : "No SIEM visibility: nobody sees this attempt."]); return; }
      if (i === s.path.length - 1) {
        clearInterval(timer.current);
        setLog((l) => [...l, `⚠ ${s.reached}`, def.siem ? s.alert : "✖ No alert raised: attack is undetected."]);
        if (def.siem) setFlash(true);
        return;
      }
      i += 1; setStep(i);
    }, 750);
  }

  const pos = step >= 0 ? NODES[s.path[Math.min(step, s.path.length - 1)]] : null;
  const n = NODES[sel];

  return (
    <div className="lab-grid net">
      <section className="panel">
        <header className="panel-head"><h3>Network topology</h3><span className="muted">click a node</span></header>
        <svg viewBox="0 0 880 520" className="net-svg" role="img" aria-label="Network diagram with Internet, firewall, DMZ web server, application server, database, SIEM and workstations">
          {EDGES.map(([a, b]) => {
            const A = NODES[a], B = NODES[b];
            const hot = step >= 0 && edgeOn(a, b, s.path, step);
            const dashed = a === "siem" || b === "siem";
            return <line key={a + b} x1={A.x} y1={A.y} x2={B.x} y2={B.y} className={hot ? "edge hot" : dashed ? "edge dash" : "edge"} />;
          })}
          {Object.entries(NODES).map(([id, nd]) => (
            <g key={id} transform={`translate(${nd.x},${nd.y})`} className={`node ${sel === id ? "sel" : ""} ${id === "siem" && flash ? "flash" : ""}`} onClick={() => setSel(id)} tabIndex={0} onKeyDown={(e) => e.key === "Enter" && setSel(id)} role="button" aria-label={nd.label}>
              <circle r="30" />
              <text y="4" textAnchor="middle" className="glyph">{{ cloud: "☁", shield: "▣", server: "▤", db: "⛁", eye: "◉", pc: "▭" }[nd.kind]}</text>
              <text y="52" textAnchor="middle" className="lbl">{nd.label}</text>
            </g>
          ))}
          {pos && <g style={{ transform: `translate(${pos.x}px,${pos.y}px)`, transition: "transform .7s linear" }}><circle r="9" className="packet" /></g>}
        </svg>
        <div className="node-info"><b>{n.label}</b> · <code>{n.ip}</code><p>{n.info}</p></div>
      </section>
      <section className="panel">
        <header className="panel-head"><h3>Attack simulation</h3></header>
        <label className="field">Scenario
          <select value={scn} onChange={(e) => { setScn(e.target.value); setStep(-1); setLog([]); setFlash(false); }}>
            {Object.entries(SCENARIOS).map(([k, v]) => <option key={k} value={k}>{v.name}</option>)}
          </select>
        </label>
        <div className="checks">
          <label><input type="checkbox" checked={def.ssh} onChange={(e) => setDef({ ...def, ssh: e.target.checked })} /> Restrict SSH to VPN only (firewall rule)</label>
          <label><input type="checkbox" checked={def.seg} onChange={(e) => setDef({ ...def, seg: e.target.checked })} /> Network segmentation (DMZ cannot reach internal tiers)</label>
          <label><input type="checkbox" checked={def.siem} onChange={(e) => setDef({ ...def, siem: e.target.checked })} /> Forward logs to SIEM and alert</label>
        </div>
        <button className="btn primary" onClick={run}><Play size={14} /> Run simulation</button>
        <pre className="net-log" aria-live="polite">{log.length ? log.join("\n") : "Toggle defences, then run the simulation to see where the attack stops and whether it is detected."}</pre>
        <p className="note">Teaching model: defence-in-depth means prevention (firewall rules, segmentation) plus detection (SIEM). Addresses use documentation ranges and private ranges; no real systems are involved.</p>
      </section>
    </div>
  );
}
