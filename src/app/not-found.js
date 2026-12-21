import Link from "next/link";

export const metadata = { title: "404 | Sejjwal Yadav" };

export default function NotFound() {
  return (
    <section className="section-wrap nf">
      <div className="terminal-window">
        <div className="terminal-top"><div className="window-dots"><i /><i /><i /></div><span>visitor@sejjwal:~</span><span className="terminal-live err"><b /> ERROR</span></div>
        <div className="terminal-body nf-body">
          <pre className="term-input">$ cd /requested/page</pre>
          <pre className="term-output err">bash: cd: /requested/page: No such file or directory{"\n"}HTTP 404 · segmentation fault (core dumped)</pre>
          <pre className="term-output">Possible causes:{"\n"}  - the link is outdated{"\n"}  - the page was moved{"\n"}  - you are probing for hidden paths (I see you 👀)</pre>
          <pre className="term-input">$ ls</pre>
          <pre className="term-output">about/  skills/  projects/  cyber-lab/  resume.pdf</pre>
          <div className="hero-actions"><Link className="button-primary" href="/">cd ~</Link><Link className="button-ghost" href="/cyber-lab">cd cyber-lab</Link></div>
        </div>
      </div>
    </section>
  );
}
