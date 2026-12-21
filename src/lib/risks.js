export const bandOf = (score) => (score >= 17 ? "Critical" : score >= 10 ? "High" : score >= 5 ? "Medium" : "Low");
export const BAND_COLOR = { Low: "#4aa564", Medium: "#d9c13f", High: "#e8893a", Critical: "#ff5a5a" };
export const TREATMENTS = ["Mitigate", "Transfer", "Accept", "Avoid"];

export const residualOf = (r) => Math.max(1, Math.round(r.likelihood * r.impact * (1 - r.effectiveness / 100)));

export function recommend(r) {
  const band = bandOf(r.likelihood * r.impact);
  const resid = bandOf(residualOf(r));
  const base = {
    Critical: "Escalate to management now; implement compensating controls immediately and track weekly.",
    High: "Prioritise in the next remediation cycle with a named owner and a dated target.",
    Medium: "Schedule remediation and review at the next quarterly risk meeting.",
    Low: "Monitor; accept formally if it stays within risk appetite.",
  }[band];
  const tail =
    r.treatment === "Accept" && band !== "Low" && band !== "Medium"
      ? " Acceptance of a High/Critical risk needs documented sign-off from risk owner and management."
      : r.treatment === "Transfer"
      ? " Transfer (insurance/contract) does not remove the impact on the business; keep a monitoring control."
      : r.treatment === "Avoid"
      ? " Avoidance means retiring the asset or activity; confirm nothing depends on it."
      : ` Control effectiveness of ${r.effectiveness}% leaves residual risk at ${resid}.`;
  return base + tail;
}

// Illustrative register: control references are category-level mappings to ISO/IEC 27001:2022 Annex A and NIST CSF 2.0.
export const SEED_RISKS = [
  { id: "R1", asset: "Customer database", threat: "SQL injection via public web form", likelihood: 4, impact: 5, treatment: "Mitigate", control: "Parameterised queries, WAF, code review", iso: "A.8.28", csf: "PR.PS", effectiveness: 60 },
  { id: "R2", asset: "Admin accounts (SSH)", threat: "Brute-force / credential stuffing", likelihood: 4, impact: 4, treatment: "Mitigate", control: "MFA, lockout, restrict SSH, log monitoring", iso: "A.8.5", csf: "PR.AA", effectiveness: 70 },
  { id: "R3", asset: "Employee laptops", threat: "Phishing leading to malware", likelihood: 4, impact: 3, treatment: "Mitigate", control: "Endpoint protection, awareness training", iso: "A.8.7 / A.6.3", csf: "PR.AT", effectiveness: 50 },
  { id: "R4", asset: "Backups", threat: "Ransomware encrypts backup copies", likelihood: 3, impact: 5, treatment: "Mitigate", control: "Offline / immutable backups, restore tests", iso: "A.8.13", csf: "RC.RP", effectiveness: 65 },
  { id: "R5", asset: "Third-party SaaS", threat: "Vendor breach exposes company data", likelihood: 3, impact: 4, treatment: "Transfer", control: "Supplier assessment, contract clauses", iso: "A.5.19", csf: "GV.SC", effectiveness: 30 },
  { id: "R6", asset: "Public web server", threat: "Unpatched known vulnerability", likelihood: 4, impact: 4, treatment: "Mitigate", control: "Vulnerability scanning, patch SLAs", iso: "A.8.8", csf: "ID.RA", effectiveness: 55 },
  { id: "R7", asset: "Cloud IAM roles", threat: "Over-privileged roles abused", likelihood: 3, impact: 4, treatment: "Mitigate", control: "Least privilege, periodic access review", iso: "A.8.2", csf: "PR.AA", effectiveness: 50 },
  { id: "R8", asset: "Log pipeline", threat: "Insufficient logging hides an incident", likelihood: 2, impact: 3, treatment: "Mitigate", control: "Centralised logging, alert rules", iso: "A.8.15", csf: "DE.CM", effectiveness: 60 },
];
