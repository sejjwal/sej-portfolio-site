export const profile = {
  name: "Sejjwal Yadav",
  handle: "sejjwal",
  title: "Entry-Level Cybersecurity Analyst",
  roles: ["SOC / Blue Team", "Vulnerability Assessment", "GRC Foundations"],
  areasOfInterest: ["GRC Analyst", "SOC / Blue Team Learner", "Risk & Compliance", "Vulnerability Assessment"],
  availability: "On the hunt for security challenges",
  email: "sejwalateri18@gmail.com",
  github: "https://github.com/sejjwal",
  linkedin: "https://www.linkedin.com/in/sejjwal-yadav-1230v/",
  resume: "/resume.pdf",
  tagline: "University labs and practical projects in SOC monitoring, vulnerability assessment and GRC.",
  about:
    "Information Technology graduate (B.E., June 2026) with the Google Cybersecurity Professional Certificate and university lab practice in network reconnaissance, packet analysis, vulnerability assessment and digital forensics. Built RISKOPS, a Python GRC demonstration using fictional data, and a Python SSH log analyzer tested on sample logs; seeking an entry-level cybersecurity analyst, SOC or GRC role.",
  education: { degree: "B.E. in Information Technology", school: "Chandigarh University, Punjab", years: "2022–2026" },
};

export const skillGroups = [
  { group: "Security tools", items: [
    { name: "Nmap", note: "Used for network reconnaissance in university coursework and practical labs.", evidence: [{ label: "Cybersecurity Lab Experience", href: "/#lab-experience" }] },
    { name: "Wireshark", note: "Used for packet capture and inspection in university coursework and practical labs.", evidence: [{ label: "Cybersecurity Lab Experience", href: "/#lab-experience" }] },
    { name: "Burp Suite", note: "Used to intercept and inspect HTTP requests in practical labs.", evidence: [{ label: "Cybersecurity Lab Experience", href: "/#lab-experience" }] },
    { name: "Nessus", note: "Used for vulnerability scanning exercises in Kali Linux labs.", evidence: [{ label: "Cybersecurity Lab Experience", href: "/#lab-experience" }] },
    { name: "OpenVAS", note: "Used for vulnerability scanning exercises in university labs.", evidence: [{ label: "Cybersecurity Lab Experience", href: "/#lab-experience" }] },
    { name: "Kali Linux", note: "Used for vulnerability scanning exercises in university labs.", evidence: [{ label: "Cybersecurity Lab Experience", href: "/#lab-experience" }] },
    { name: "Autopsy", note: "Used for deleted image recovery in university forensic labs.", evidence: [{ label: "Cybersecurity Lab Experience", href: "/#lab-experience" }] },
    { name: "FTK Imager", note: "Used in university forensic exercises.", evidence: [{ label: "Cybersecurity Lab Experience", href: "/#lab-experience" }] },
  ] },
  { group: "Security practice", items: [
    { name: "Log analysis", note: "Implemented SSH authentication event parsing and suspicious pattern detection.", evidence: [{ label: "Security Log Analyzer", href: "/projects/security-log-analyzer" }] },
    { name: "Authentication monitoring", note: "Tracked source IPs, repeated failures and suspicious successful logins in SSH logs.", evidence: [{ label: "Security Log Analyzer", href: "/projects/security-log-analyzer" }] },
    { name: "Network reconnaissance", note: "Practised host and service discovery in university coursework and labs.", evidence: [{ label: "Cybersecurity Lab Experience", href: "/#lab-experience" }] },
    { name: "Packet analysis", note: "Practised packet capture and inspection in university coursework and labs.", evidence: [{ label: "Cybersecurity Lab Experience", href: "/#lab-experience" }] },
    { name: "Vulnerability assessment", note: "Practised vulnerability scanning exercises using Nessus and OpenVAS.", evidence: [{ label: "Cybersecurity Lab Experience", href: "/#lab-experience" }] },
    { name: "Incident response fundamentals", note: "Foundational academic knowledge.", evidence: [] },
    { name: "SIEM concepts", note: "Applied in an educational mini-SIEM tested on sample logs; not a production SIEM.", evidence: [{ label: "Security Log Analyzer", href: "/projects/security-log-analyzer" }] },
    { name: "Digital forensics", note: "Practised deleted image recovery and forensic exercises in university labs.", evidence: [{ label: "Cybersecurity Lab Experience", href: "/#lab-experience" }] },
  ] },
  { group: "Programming & data", items: [
    { name: "Python", note: "Built RISKOPS and the SSH Security Log Analyzer.", evidence: [{ label: "RISKOPS", href: "/projects/riskops" }, { label: "Security Log Analyzer", href: "/projects/security-log-analyzer" }] },
    { name: "Streamlit", note: "Built the RISKOPS and SSH log analysis interfaces with Streamlit.", evidence: [{ label: "RISKOPS", href: "/projects/riskops" }, { label: "Security Log Analyzer", href: "/projects/security-log-analyzer" }] },
    { name: "Rust", note: "Built MagicID, a file-type identification utility using magic-byte signatures.", evidence: [{ label: "MagicID", href: "/projects/magicid" }] },
    { name: "C++", note: "Programming skill from academic background.", evidence: [] },
    { name: "Java", note: "Programming skill from academic background.", evidence: [] },
    { name: "JavaScript", note: "Programming skill used in this portfolio and its interactive labs.", evidence: [{ label: "Cyber Lab", href: "/cyber-lab" }] },
    { name: "SQL", note: "Data skill from academic background.", evidence: [] },
    { name: "SQLite", note: "Used for local data storage in the RISKOPS portfolio demonstration.", evidence: [{ label: "RISKOPS", href: "/projects/riskops" }] },
    { name: "MongoDB", note: "Database skill listed in the latest cybersecurity resume.", evidence: [] },
  ] },
  { group: "Operating systems", items: [
    { name: "Linux", note: "Used in university labs, including Kali Linux vulnerability scanning exercises.", evidence: [{ label: "Cybersecurity Lab Experience", href: "/#lab-experience" }] },
    { name: "Windows", note: "Included in academic operating systems background.", evidence: [] },
  ] },
  { group: "GRC foundations · currently studying", items: [
    { name: "ISO/IEC 27001", note: "Currently studying this GRC foundation; not a certification or professional experience.", evidence: [{ label: "Risk simulator (educational project)", href: "/projects/grc-risk-assessment" }] },
    { name: "NIST CSF 2.0", note: "Currently studying this GRC foundation; not a certification or professional experience.", evidence: [{ label: "Risk simulator (educational project)", href: "/projects/grc-risk-assessment" }] },
    { name: "Risk assessment", note: "Currently studying GRC risk assessment; not professional experience.", evidence: [{ label: "Risk simulator (educational project)", href: "/projects/grc-risk-assessment" }] },
  ] },
];

export const certifications = [
  { name: "Google Cybersecurity Professional Certificate", issuer: "Google / Coursera", date: "July 2025", verification: "https://coursera.org/verify/professional-cert/3QOZIDW4P6PB" },
  { name: "Cybersecurity Attack and Defense Fundamentals Specialization", issuer: "EC-Council / Coursera", date: "September 2024", verification: "https://coursera.org/verify/specialization/424NY6VUZNQQ" },
  { name: "NoSQL, Big Data, and Spark Foundations", issuer: "IBM / Coursera", date: "September 2024", verification: "https://coursera.org/verify/specialization/9AW7LXM4URQK" },
  { name: "Java FullStack Developer", issuer: "Board Infinity / Coursera", date: "March 2026", verification: "https://coursera.org/verify/specialization/M7F6PTN6CHDE" },
  { name: "Blockchain Technology using Ethereum and Polygon", issuer: "Chandigarh University / MetaCrafters · Additional training", date: "June–August 2024" },
  { name: "Foundation of Cloud IoT Edge ML", issuer: "NPTEL / IIT Kanpur · Additional training", date: "April 2025 · Elite, 68%" },
];

export const labExperience = [
  "Network reconnaissance using Nmap, including open-port identification, service detection and OS detection.",
  "Packet capture and inspection using Wireshark.",
  "Vulnerability scanning exercises using Nessus and OpenVAS in Kali Linux.",
  "HTTP request interception and inspection using Burp Suite.",
  "Deleted image recovery using Autopsy and forensic exercises using FTK Imager.",
];

export const roadmap = [
  { title: "Vulnerability Assessment Lab", skill: "Vulnerability assessment", status: "Planned", text: "Scan an intentionally vulnerable lab with Nmap and Nessus, then publish a prioritised findings report." },
  { title: "Network Traffic Analyzer", skill: "Network security", status: "Planned", text: "Analyse packet captures and document findings from a controlled lab." },
];
