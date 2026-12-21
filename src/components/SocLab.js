"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { Download, Play, Pause, RotateCcw, ShieldAlert } from "lucide-react";
import { SAMPLE_LOG } from "../lib/sampleLog";
import { detectThreats, eventsToCsv, logLine, parseLog, summarize } from "../lib/analyzer";
import { beep } from "../lib/sound";

const rnd = (a) => a[Math.floor(Math.random() * a.length)];
const IPS = ["203.0.113.45", "198.51.100.23", "192.0.2.77", "10.0.0.31", "172.16.4.9"];
const USERS = ["admin", "root", "test", "ubuntu", "oracle", "deploy"];

function download(name, text, type) {
  const url = URL.createObjectURL(new Blob([text], { type }));
  const a = document.createElement("a"); a.href = url; a.download = name; a.click(); URL.revokeObjectURL(url);
}

export default function SocLab() {
  const [log, setLog] = useState(SAMPLE_LOG);
  const [threshold, setThreshold] = useState(5);
  const [windowMin, setWindowMin] = useState(5);
  const [live, setLive] = useState(false);
  const clock = useRef(new Date(new Date().getFullYear(), 11, 18, 9, 13, 0));

  const events = useMemo(() => parseLog(log), [log]);
  const alerts = useMemo(() => detectThreats(events, { threshold, windowMin }), [events, threshold, windowMin]);
  const stats = useMemo(() => summarize(events), [events]);
  const maxFail = Math.max(1, ...stats.perIp.map(([, n]) => n));

  const append = (lines) => setLog((l) => l.trimEnd() + "\n" + lines.join("\n"));
  const tick = (s) => { clock.current = new Date(+clock.current + s * 1000); return clock.current; };
  const bruteForce = () => { const ip = rnd(IPS); append(Array.from({ length: threshold + 1 }, () => logLine(tick(2 + Math.random() * 6), "fail", rnd(USERS), ip))); beep(200, 0.15, 0.03, "sawtooth"); };
  const compromise = () => { const ip = rnd(IPS); append([...Array.from({ length: threshold }, () => logLine(tick(3), "fail", rnd(USERS), ip)), logLine(tick(25), "ok", "admin", ip)]); beep(160, 0.25, 0.04, "sawtooth"); };
  const reset = () => { setLog(SAMPLE_LOG); setLive(false); };

  useEffect(() => {
    if (!live) return;
    const id = setInterval(() => {
      const failed = Math.random() < 0.7;
      append([logLine(tick(1 + Math.random() * 4), failed ? "fail" : "ok", rnd(USERS), failed && Math.random() < 0.6 ? IPS[0] : rnd(IPS))]);
    }, 1100);
    return () => clearInterval(id);
  }, [live]);

  const recent = [...events].slice(-10).reverse();
  const alertsJson = JSON.stringify(alerts.map(({ usernames, ...a }) => a), null, 2);

  return (
    <div className="lab-grid">
      <section className="panel">
        <header className="panel-head"><h3>auth.log input</h3><span className="muted">editable · parsed live</span></header>
        <textarea className="log-input" value={log} onChange={(e) => setLog(e.target.value)} spellCheck="false" aria-label="SSH authentication log" rows={11} />
        <div className="controls">
          <label>Failure threshold <b>{threshold}</b><input type="range" min="2" max="10" value={threshold} onChange={(e) => setThreshold(+e.target.value)} /></label>
          <label>Time window <b>{windowMin} min</b><input type="range" min="1" max="15" value={windowMin} onChange={(e) => setWindowMin(+e.target.value)} /></label>
        </div>
        <div className="btn-row">
          <button className="btn" onClick={bruteForce}><ShieldAlert size={14} /> Simulate brute force</button>
          <button className="btn" onClick={compromise}><ShieldAlert size={14} /> Simulate compromise</button>
          <button className={live ? "btn on" : "btn"} onClick={() => setLive(!live)}>{live ? <Pause size={14} /> : <Play size={14} />} Live feed</button>
          <button className="btn" onClick={reset}><RotateCcw size={14} /> Reset</button>
        </div>
        <p className="note">Runs the same detection rules as the Python tool (regex parse, per-IP sliding window, HIGH → CRITICAL when a login succeeds from the same IP), ported to JavaScript and executed in your browser. Log data here is sample or simulated.</p>
      </section>

      <section className="panel">
        <header className="panel-head"><h3>SOC dashboard</h3><span className={alerts.length ? "pill bad" : "pill ok"}>{alerts.length ? `${alerts.length} ACTIVE ALERT${alerts.length > 1 ? "S" : ""}` : "NO ALERTS"}</span></header>
        <div className="kpis">
          {[["Events", stats.total], ["Failed", stats.failed], ["Successful", stats.success], ["Source IPs (failed)", stats.sourceIps]].map(([k, v]) => <div key={k}><b>{v}</b><span>{k}</span></div>)}
        </div>
        <h4 className="sub">Alerts</h4>
        {alerts.length === 0 && <p className="muted">No source exceeded the threshold within the window.</p>}
        {alerts.map((a) => (
          <div key={a.ip} className={`alert ${a.severity.toLowerCase()}`}>
            <span className="sev">{a.severity}</span>
            <div><b>{a.ip}</b> — {a.alert}<small>{a.failed_attempts} failed attempts in {a.time_window} · users tried: {a.usernames.join(", ")} · {a.successful_login_detected ? "successful login followed" : "no successful login"}</small></div>
          </div>
        ))}
        <h4 className="sub">Failed logins by source IP</h4>
        <div className="bars">
          {stats.perIp.length === 0 && <p className="muted">No failed logins.</p>}
          {stats.perIp.map(([ip, n]) => (
            <div key={ip} className="bar-row"><span>{ip}</span><div><i style={{ width: `${(n / maxFail) * 100}%` }} className={n >= threshold ? "hot" : ""} /></div><b>{n}</b></div>
          ))}
        </div>
        <h4 className="sub">Latest events</h4>
        <div className="table-wrap">
          <table><thead><tr><th>Time</th><th>Type</th><th>User</th><th>Source IP</th></tr></thead>
            <tbody>{recent.map((e, i) => <tr key={i}><td>{e.ts.toTimeString().slice(0, 8)}</td><td className={e.type === "FAILED_LOGIN" ? "t-bad" : "t-ok"}>{e.type}</td><td>{e.username}</td><td>{e.ip}</td></tr>)}</tbody></table>
        </div>
        <div className="btn-row">
          <button className="btn" onClick={() => download("security_alerts.json", alertsJson, "application/json")}><Download size={14} /> alerts.json</button>
          <button className="btn" onClick={() => download("login_events.csv", eventsToCsv(events), "text/csv")}><Download size={14} /> events.csv</button>
        </div>
      </section>
    </div>
  );
}
