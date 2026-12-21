import Link from "next/link";
import { ArrowDownToLine, ArrowUpRight } from "lucide-react";
import { profile } from "../../data/portfolio";

export const metadata = {
  title: "Resume | Sejjwal Yadav",
  description: "Preview and download Sejjwal Yadav's cybersecurity resume.",
};

export default function ResumePreview() {
  return (
    <section className="section-wrap resume-preview-page">
      <div className="resume-preview-heading">
        <div><span className="eyebrow">DOCUMENT / PDF</span><h1>Resume</h1></div>
        <Link className="button-ghost" href="/">Back to portfolio</Link>
      </div>
      <div className="resume-viewer">
        <iframe src={`${profile.resume}#view=FitH`} title="Sejjwal Yadav resume PDF">
          <p>Your browser does not support embedded PDFs. <a href={profile.resume} target="_blank" rel="noreferrer">Open the resume in a new tab.</a></p>
        </iframe>
      </div>
      <div className="resume-preview-actions">
        <a className="text-link" href={profile.resume} target="_blank" rel="noreferrer">Open PDF in a new tab <ArrowUpRight size={15} /></a>
        <a className="button-primary" href={profile.resume} download="Resume.pdf">Download Resume <ArrowDownToLine size={16} /></a>
      </div>
    </section>
  );
}
