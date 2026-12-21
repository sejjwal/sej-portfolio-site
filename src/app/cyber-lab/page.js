import { Suspense } from "react";
import LabTabs from "../../components/LabTabs";

export const metadata = { title: "~/cyber-lab | Sejjwal Yadav", description: "Interactive SOC monitoring, GRC risk register and network analysis labs." };

export default function CyberLab() {
  return (
    <section className="section-wrap lab-page">
      <div className="page-head">
        <span className="eyebrow">~/cyber-lab</span>
        <h1>Cyber Lab</h1>
        <p>Working tools instead of screenshots. Everything runs in your browser on sample or simulated data.</p>
      </div>
      <Suspense fallback={<p className="muted">Loading lab…</p>}><LabTabs /></Suspense>
    </section>
  );
}
