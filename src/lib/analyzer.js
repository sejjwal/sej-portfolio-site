// JavaScript port of the detection logic in sejjwal/security-log-analyzer (main.py).
// Same regexes, same per-IP sliding window, same HIGH -> CRITICAL escalation.
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const FAILED = /Failed password for (?:invalid user )?(\S+) from ([\d.]+)/;
const ACCEPTED = /Accepted password for (\S+) from ([\d.]+)/;
const STAMP = /^([A-Z][a-z]{2})\s+(\d{1,2})\s+(\d{2}):(\d{2}):(\d{2})/;

export function parseLog(text, year = new Date().getFullYear()) {
  const events = [];
  for (const line of text.split("\n")) {
    const m = STAMP.exec(line);
    if (!m) continue;
    const month = MONTHS.indexOf(m[1]);
    if (month < 0) continue;
    const ts = new Date(year, month, +m[2], +m[3], +m[4], +m[5]);
    const f = FAILED.exec(line);
    const s = f ? null : ACCEPTED.exec(line);
    if (f) events.push({ type: "FAILED_LOGIN", username: f[1], ip: f[2], ts, message: line.trim() });
    else if (s) events.push({ type: "SUCCESSFUL_LOGIN", username: s[1], ip: s[2], ts, message: line.trim() });
  }
  return events;
}

export function detectThreats(events, { threshold = 5, windowMin = 5 } = {}) {
  const win = windowMin * 60000;
  const failures = new Map();
  const successes = new Map();
  for (const e of events) {
    const bucket = e.type === "FAILED_LOGIN" ? failures : successes;
    if (!bucket.has(e.ip)) bucket.set(e.ip, []);
    bucket.get(e.ip).push(e);
  }
  const alerts = [];
  for (const [ip, list] of failures) {
    const attempts = [...list].sort((a, b) => a.ts - b.ts);
    let first = null;
    for (let i = 0; i < attempts.length && !first; i++) {
      const window = attempts.slice(i).filter((x) => x.ts - attempts[i].ts <= win);
      if (window.length >= threshold) first = window;
    }
    if (!first) continue;
    const start = first[0].ts;
    const end = first[threshold - 1].ts;
    const after = (successes.get(ip) || []).filter((x) => x.ts >= start && x.ts <= new Date(+end + win));
    alerts.push({
      severity: after.length ? "CRITICAL" : "HIGH",
      ip,
      alert: after.length ? "Successful login after repeated failures" : "Possible brute-force activity",
      failed_attempts: first.length,
      time_window: `${windowMin} minutes`,
      successful_login_detected: after.length > 0,
      usernames: [...new Set(first.map((x) => x.username))],
    });
  }
  return alerts.sort((a, b) => (a.severity === b.severity ? 0 : a.severity === "CRITICAL" ? -1 : 1));
}

export function summarize(events) {
  const failed = events.filter((e) => e.type === "FAILED_LOGIN");
  const perIp = {};
  failed.forEach((e) => (perIp[e.ip] = (perIp[e.ip] || 0) + 1));
  return {
    total: events.length,
    failed: failed.length,
    success: events.length - failed.length,
    sourceIps: Object.keys(perIp).length,
    perIp: Object.entries(perIp).sort((a, b) => b[1] - a[1]),
  };
}

export function eventsToCsv(events) {
  const esc = (v) => `"${String(v).replace(/"/g, '""')}"`;
  const rows = events.map((e) => [e.type, e.username, e.ip, e.ts.toISOString(), e.message].map(esc).join(","));
  return ["type,username,ip,timestamp,message", ...rows].join("\n");
}

const pad = (n) => String(n).padStart(2, "0");
export function logLine(date, kind, user, ip) {
  const stamp = `${MONTHS[date.getMonth()]} ${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
  const pid = 200 + Math.floor(Math.random() * 800);
  const port = 40000 + Math.floor(Math.random() * 20000);
  const verb = kind === "ok" ? "Accepted" : "Failed";
  return `${stamp} server sshd[${pid}]: ${verb} password for ${user} from ${ip} port ${port} ssh2`;
}
