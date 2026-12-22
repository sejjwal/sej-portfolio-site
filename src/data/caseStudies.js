const GH = "https://github.com/sejjwal";

export const caseStudies = [
  {
    slug: "riskops",
    title: "RISKOPS",
    subtitle: "GRC & risk management · Demonstration",
    domain: "Governance, Risk & Compliance",
    status: "Portfolio demonstration",
    tagline: "GRC platform demonstration using fictional company data to connect risk, controls, vendor reviews, audits and remediation.",
    repo: "https://github.com/sejjwal/RISKOPS",
    live: { label: "Live Demo", href: "https://riskops-h9kqwsezkdihd4hcaek8ee.streamlit.app/" },
    cover: "/screenshots/riskops/01_dashboard.png",
    tools: ["Python", "Streamlit", "SQLite", "Pandas", "Plotly", "ReportLab", "Pytest"],
    highlights: [
      "Seven Streamlit modules on one SQLite database, with 5×5 inherent and residual risk scoring, treatment plans and risk acceptance.",
      "Mapped 93 ISO/IEC 27001:2022 Annex A controls to NIST CSF 2.0, with evidence, vendor risk, audit, policy and remediation tracking.",
      "Executive dashboard, seven PDF reports and 76 automated tests with Pytest.",
    ],
    problem: "RISKOPS is a portfolio demonstration using fictional company data. It shows how risk, controls, vendor reviews, audit findings, policies and remediation can be tracked together; it is not a production system.",
    architecture: ["Streamlit interface", "Seven GRC workspaces", "Scoring and approval workflows", "SQLite data store", "Evidence register", "PDF reports"],
    methodology: [
      "Risk assessment scores likelihood and impact on a 1–5 scale and records inherent and residual risk, treatment and risk-acceptance decisions.",
      "Compliance management includes a 93-control ISO/IEC 27001:2022 Annex A register, evidence references, gap notes and NIST CSF 2.0 mapping.",
      "Vendor management uses a weighted questionnaire, residual-risk rating and reassessment tracking.",
      "Internal audit workflows cover audit status, findings, corrective actions and closure verification.",
      "Policy workflows cover draft, review, approval, version history and review dates; remediation actions link to risks, controls, vendors, policies and audit findings.",
      "The dashboard and seven ReportLab generators produce executive views and PDF deliverables from the local database.",
    ],
    code: null,
    findings: ["The project includes 76 automated Pytest tests.", "The dashboard and seven PDF reports present portfolio demonstration data across risk, controls, vendors, audits, policies and remediation."],
    limitations: ["Uses fictional company data and SQLite persistence for demonstration. The persona selector is a demo role switch, not authentication; this is not a production system."],
    screenshots: [
      ["/screenshots/riskops/01_dashboard.png", "RISKOPS executive dashboard"],
    ],
  },
  {
    slug: "security-log-analyzer",
    title: "Security Log Analyzer",
    subtitle: "Mini SIEM · Educational project",
    domain: "Security Operations",
    status: "Published on GitHub",
    tagline: "Educational SSH log monitor using sample logs to surface brute-force patterns and severity-rated alerts. Not a production SIEM.",
    repo: `${GH}/security-log-analyzer`,
    live: { label: "Live Streamlit demo", href: "https://security-log-analyzer-5t5tweulcuwiznxrtewmua.streamlit.app/" },
    tools: ["Python", "Streamlit", "Pandas", "Regex", "Matplotlib", "CSV / JSON"],
    cover: "/screenshots/soc-dashboard.png",
    highlights: [
      "Monitors failed and successful SSH logins and tracks source IPs.",
      "Detects brute-force patterns and successful logins after repeated failures.",
      "Raises HIGH and CRITICAL alerts and exports CSV and JSON reports.",
      "Includes a Streamlit SOC dashboard and three unit tests for alert thresholds.",
    ],
    problem:
      "SSH is a constant target for password guessing, and raw auth.log files are noisy. The dangerous signal is not the failures on their own but a successful login from the same source right after them. I wanted a lightweight tool that turns raw log lines into prioritised, exportable alerts, the same workflow a SOC analyst performs in a SIEM.",
    architecture: ["auth.log (sshd)", "Regex parser → events", "Per-IP sliding window", "Severity engine", "CSV + JSON reports", "Streamlit dashboard"],
    methodology: [
      "Parse: two regular expressions extract the username and source IP from Failed password (including invalid user) and Accepted password lines; syslog timestamps are converted to datetimes.",
      "Detect: failures are grouped by source IP and a 5-minute window slides across each IP's attempts. Five or more failures inside one window is flagged.",
      "Correlate: if the same IP has an accepted login between the window start and five minutes after it ends, the alert escalates from HIGH to CRITICAL (possible account compromise).",
      "Report: every event is written to login_events.csv and every alert to security_alerts.json, then visualised in a Streamlit SOC dashboard.",
      "Verify: three unit tests cover a critical alert, a high alert, and suppression of activity below the threshold.",
    ],
    code: `THRESHOLD = 5
TIME_WINDOW = timedelta(minutes=5)

FAILED_PATTERN  = re.compile(r"Failed password for (?:invalid user )?(\\S+) from ([\\d.]+)")
SUCCESS_PATTERN = re.compile(r"Accepted password for (\\S+) from ([\\d.]+)")

severity = "CRITICAL" if successful_after else "HIGH"`,
    findings: [
      "Bundled sample log: 8 events (6 failed, 2 successful) across 3 source IPs; 2 IPs generated failures.",
      "One CRITICAL alert: 192.168.1.50 made 5 failed attempts using admin, root and user within 18 seconds (09:10:12 to 09:10:30), then logged in successfully at 09:12:30.",
      "10.0.0.25 had a single failure and correctly raised no alert (below threshold).",
    ],
    limitations: [
      "Educational project tested on sample logs; it is not a production SIEM.",
      "Detection covers password authentication from a single source IP; it does not yet correlate distributed attacks or key-based logins.",
      "Static threshold and window, with no GeoIP or threat-intelligence enrichment yet.",
    ],
    screenshots: [
      ["/screenshots/soc-dashboard.png", "Streamlit SOC dashboard"],
      ["/screenshots/critical-alert.png", "Critical alert for successful login after repeated failures"],
      ["/screenshots/security-reports.png", "Generated CSV and JSON security reports"],
      ["/screenshots/test-result.png", "Passing automated unit tests"],
    ],
  },
  {
    slug: "grc-risk-assessment",
    title: "GRC Risk Assessment",
    subtitle: "Interactive risk register",
    domain: "GRC Foundations · Study project",
    status: "Live in Cyber Lab",
    tagline: "A 5×5 risk matrix and register that scores inherent and residual risk and maps controls to ISO 27001 and NIST CSF.",
    repo: GH,
    live: { label: "Open the risk simulator", href: "/cyber-lab?tab=grc" },
    tools: ["JavaScript", "React", "ISO/IEC 27001:2022 Annex A", "NIST CSF 2.0"],
    problem:
      "Spreadsheet risk registers hide how likelihood, impact and controls interact. I wanted a model where changing one input immediately shows the new score, rating, recommended treatment and residual risk, the same reasoning used in a real risk assessment.",
    architecture: ["Asset + threat", "Likelihood × Impact", "Inherent score & band", "Treatment + control", "Residual score", "Recommendation + CSV export"],
    methodology: [
      "Score: inherent risk = likelihood (1 to 5) × impact (1 to 5).",
      "Rate: 1 to 4 Low, 5 to 9 Medium, 10 to 16 High, 17 to 25 Critical.",
      "Treat: choose Mitigate, Transfer, Accept or Avoid; for mitigation set the expected control effectiveness.",
      "Residual: residual score = inherent × (1 − effectiveness), then re-rated.",
      "Map: each risk references a control category in ISO/IEC 27001:2022 Annex A and a NIST CSF 2.0 category.",
    ],
    findings: [
      "The sample register is illustrative (8 risks across web, identity, endpoint, backup, supplier and logging domains) and is meant to demonstrate method, not a real organisation.",
      "Rating bands and recommendation wording are simulator guidance, not a mandated standard.",
    ],
    limitations: ["Sample data only; a real assessment needs asset owners, business context and agreed risk appetite."],
    screenshots: [],
  },
  {
    slug: "magicid",
    title: "MagicID",
    subtitle: "File type identification",
    domain: "Security engineering",
    status: "Rust CLI",
    tagline: "Rust utility that identifies actual file types from magic bytes, checks extension mismatches, and supports recursive scanning and JSON output.",
    repo: "https://github.com/sejjwal/MagicID",
    live: null,
    tools: ["Rust", "Byte-signature analysis", "JSON output"],
    problem:
      "File extensions are trivially spoofed, for example malware renamed to .jpg. Audits and forensic workflows need the real type, based on the file's contents.",
    architecture: ["Input file or directory", "Read header bytes", "Match 60+ signatures", "Apply depth / category filters", "Compare extension", "Text / JSON report"],
    methodology: [
      "Read the leading bytes of each file and match them against a database of 60+ signatures (images, executables, archives, documents, disk images).",
      "Compare the detected type with the claimed extension and flag mismatches as disguised or non-compliant files.",
      "Support recursive directory scanning, depth and category filters, and JSON output.",
    ],
    findings: ["Supports 60+ file signatures.", "Detects mismatches between extensions and actual file types.", "Supports recursive scans, depth and category filters, and JSON output."],
    limitations: ["Magic-byte matching identifies the format, not whether the content is malicious."],
    screenshots: [],
  },
  {
    slug: "password-security-tool",
    title: "Password Security Tool",
    subtitle: "Policy compliance analyzer",
    domain: "Access control",
    status: "Python · CLI + Web",
    tagline: "Entropy-based password analyzer with crack-time estimation and a secure generator.",
    repo: GH,
    live: null,
    tools: ["Python", "Entropy scoring", "OS-level CSPRNG", "CLI + Web UI"],
    problem: "Weak passwords are an access-control risk. Policy checks should be measurable and understandable to non-technical users.",
    architecture: ["Password input", "Entropy score", "Pattern checks", "Crack-time estimate", "Policy verdict", "CLI / Web output"],
    methodology: [
      "Score strength with entropy and estimate crack time.",
      "Detect weak passwords and common attack patterns to identify exposure.",
      "Generate passwords using an OS-level secure random source to support credential policy enforcement.",
      "Offer both CLI and web interfaces for technical and non-technical users.",
    ],
    findings: ["Measurable policy compliance per password.", "Secure generator based on OS randomness."],
    limitations: ["Estimates assume an attack model and cannot replace MFA or breach-list checks."],
    screenshots: [],
  },
];

export const getStudy = (slug) => caseStudies.find((c) => c.slug === slug);
