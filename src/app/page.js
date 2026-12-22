import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, GraduationCap, Github, Linkedin, Mail, Shield } from "lucide-react";
import KaliHeroVisual from "../components/KaliHeroVisual";
import HeroCopy from "../components/HeroCopy";
import ContactDraftForm from "../components/ContactDraftForm";
import SkillsDashboard from "../components/SkillsDashboard";
import SectionHeading from "../components/SectionHeading";
import { profile, certifications, labExperience } from "../data/portfolio";
import { caseStudies } from "../data/caseStudies";

const labCards = [
  ["soc", "SOC monitoring lab", "Paste or simulate SSH logs and watch the detection engine raise HIGH / CRITICAL alerts."],
  ["grc", "GRC risk register", "5×5 matrix, inherent vs residual risk, treatments, ISO 27001 + NIST CSF mapping."],
  ["network", "Network analysis", "Interactive topology: run an attack, toggle defences, see what the SIEM detects."],
  ["reports", "Reports & docs", "Sample outputs and case studies you can download and read."],
];
const featuredProjects = ["riskops", "security-log-analyzer", "magicid"]
  .map((slug) => caseStudies.find((project) => project.slug === slug))
  .filter(Boolean);

export default function Home() {
  return (
    <>
      <section className="home-section" id="home">
        <div className="hero section-wrap">
          <HeroCopy />
          <KaliHeroVisual />
        </div>
      </section>

      <section className="section-wrap content-section" id="about">
        <SectionHeading eyebrow="PROFILE" title="ABOUT" number="01" />
        <div className="about-profile-grid">
          <figure className="about-photo reveal">
            <Image src="/profile.jpeg" alt="Portrait of Sejjwal Yadav" width={1173} height={1564} sizes="(max-width: 680px) 76vw, 340px" />
          </figure>
          <div className="about-detail reveal">
            <h3>About Me</h3>
            <p>{profile.about}</p>
            <div className="interest-list"><span>AREAS OF INTEREST</span>{profile.areasOfInterest.map((area) => <b key={area}>{area}</b>)}</div>
          </div>
        </div>
      </section>

      <section className="section-wrap content-section" id="education">
        <SectionHeading eyebrow="DEGREE" title="EDUCATION" number="02" />
        <div className="education-card reveal"><GraduationCap size={19} /><div><h3>{profile.education.degree}</h3><p>{profile.education.school}</p></div><span>{profile.education.years}</span></div>
      </section>

      <section className="section-wrap content-section" id="skills">
        <SectionHeading eyebrow="TECHNICAL SKILLS" title="SKILLS" number="03" />
        <SkillsDashboard />
      </section>

      <section className="section-wrap content-section" id="projects">
        <SectionHeading eyebrow="SELECTED WORK" title="PROJECTS" number="04" />
        <div className="featured-project-grid reveal reveal-stagger">
          {featuredProjects.map((project, index) => (
            <article className="featured-project-card" key={project.slug}>
              {project.cover ? (
                <div className="featured-project-cover"><Image src={project.cover} alt={`${project.title} project screenshot`} fill sizes="(max-width: 680px) 88vw, (max-width: 1000px) 44vw, 350px" /></div>
              ) : (
                <div className="featured-project-cover project-cover-placeholder" aria-hidden="true"><span>{project.tools[0]} / PROJECT</span></div>
              )}
              <div className="featured-project-content">
                <div className="project-meta">0{index + 1} / {project.domain}</div>
                <h3><Link href={`/projects/${project.slug}`}>{project.title}</Link></h3>
                <p>{project.tagline}</p>
                {project.highlights?.length > 0 && <ul className="project-highlights">{project.highlights.slice(0, 3).map((item) => <li key={item}>{item}</li>)}</ul>}
                <div className="project-stack">{project.tools.map((tool) => <span key={tool}>{tool}</span>)}</div>
                <div className="featured-project-actions">
                  <Link className="project-card-case" href={`/projects/${project.slug}`}>Case study <ArrowUpRight size={14} /></Link>
                  {project.repo && <a href={project.repo} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={14} /></a>}
                  {project.live && <a href={project.live.href} target="_blank" rel="noreferrer">Live Demo <ArrowUpRight size={14} /></a>}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section-wrap content-section" id="lab">
        <SectionHeading eyebrow="SIMULATORS & UNIVERSITY LABS" title="CYBER LAB" number="05" />
        <div className="lab-cards reveal reveal-stagger">
          {labCards.map(([k, t, d]) => <Link key={k} href={`/cyber-lab?tab=${k}`} className="lab-link"><h3>{t}</h3><p>{d}</p><span>open <ArrowUpRight size={14} /></span></Link>)}
        </div>
        <div className="lab-experience-block" id="lab-experience">
          <h3>University coursework &amp; practical labs</h3>
          <p>Academic lab experience, not employment.</p>
          <ul className="experience-list reveal reveal-stagger">{labExperience.map((item) => <li key={item}><Shield size={15} /><span>{item}</span></li>)}</ul>
        </div>
      </section>

      <section className="section-wrap content-section" id="certs">
        <SectionHeading eyebrow="CERTIFICATES & TRAINING" title="CERTIFICATIONS" number="06" />
        <div className="cred-grid">
          <div className="cert-cards reveal reveal-stagger">
            {certifications.map((c, i) => (
              <article className="cert-card" key={c.name}><span className="cert-icon"><Shield size={19} /></span><span className="cert-index">0{i + 1}</span><h3>{c.name}</h3><p>{c.issuer}</p><time>{c.date}</time>{c.verification && <a className="cert-verify" href={c.verification} target="_blank" rel="noreferrer">Verify certificate <ArrowUpRight size={13} /></a>}</article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-wrap contact-section" id="contact">
        <div className="contact-top"><span className="eyebrow">07 / GET IN TOUCH</span><span className="contact-signal"><i /> OPEN TO OPPORTUNITIES</span></div>
        <div className="contact-grid">
          <div className="contact-details">
            <h2>CONTACT ME</h2>
            <p>Have logs, will read. Let&apos;s talk cybersecurity.</p>
            <div className="contact-links">
              <a href={`mailto:${profile.email}`}><Mail size={16} /> {profile.email}</a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={16} /> LinkedIn <ArrowUpRight size={13} /></a>
              <a href={profile.github} target="_blank" rel="noreferrer"><Github size={16} /> GitHub <ArrowUpRight size={13} /></a>
            </div>
          </div>
          <ContactDraftForm />
        </div>
      </section>
    </>
  );
}
