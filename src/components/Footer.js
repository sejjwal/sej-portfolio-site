import Link from "next/link";
import Logo from "./Logo";
import { profile } from "../data/portfolio";

export default function Footer() {
  return (
    <footer className="site-footer">
      <Link className="brand footer-brand" href="/"><span className="brand-mark"><Logo size={18} /></span><span>SEJJWAL<span className="brand-dot">.exe</span></span></Link>
      <span>No vulnerabilities were harmed in the making of this portfolio. Probably.</span>
      <span>© {new Date().getFullYear()} {profile.name}</span>
    </footer>
  );
}
