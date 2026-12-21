"use client";
import { useMemo, useState } from "react";
import { Download, Plus } from "lucide-react";
import { BAND_COLOR, SEED_RISKS, TREATMENTS, bandOf, recommend, residualOf } from "../lib/risks";

export default function RiskSim() {
  const [risks, setRisks] = useState(SEED_RISKS);
  const [selId, setSelId] = useState("R1");
  const [draft, setDraft] = useState({ asset: "", threat: "" });
  const sel = risks.find((r) => r.id === selId) || risks[0];
  const update = (patch) => setRisks((rs) => rs.map((r) => (r.id === sel.id ? { ...r, ...patch } : r)));
  const rows = useMemo(() => risks.map((r) => ({ ...r, score: r.likelihood * r.impact, resid: residualOf(r) })).sort((a, b) => b.score - a.score), [risks]);

  function add(e) {
    e.preventDefault();
    if (!draft.asset.trim() || !draft.threat.trim()) return;
    const id = `R${risks.length + 1}`;
    setRisks([...risks, { id, asset: draft.asset.trim(), threat: draft.threat.trim(), likelihood: 3, impact: 3, treatment: "Mitigate", control: "Define control", iso: "—", csf: "—", effectiveness: 0 }]);
    setSelId(id); setDraft({ asset: "", threat: "" });
  }
  function exportCsv() {
    const esc = (v) => `"${String(v).replace(/"/g, '""')}"`;
    const head = "ID,Asset,Threat,Likelihood,Impact,Inherent,Rating,Treatment,Control,ISO 27001:2022,NIST CSF 2.0,Effectiveness %,Residual,Residual rating";
    const body = rows.map((r) => [r.id, r.asset, r.threat, r.likelihood, r.impact, r.score, bandOf(r.score), r.treatment, r.control, r.iso, r.csf, r.effectiveness, r.resid, bandOf(r.resid)].map(esc).join(","));
    const url = URL.createObjectURL(new Blob([[head, ...body].join("\n")], { type: "text/csv" }));
    const a = document.createElement("a"); a.href = url; a.download = "risk_register.csv"; a.click(); URL.revokeObjectURL(url);
  }

  return (
    <div className="lab-grid">
      <section className="panel">
        <header className="panel-head"><h3>5 × 5 risk matrix</h3><span className="muted">inherent risk</span></header>
        <div className="matrix-wrap">
          <div className="axis-y">LIKELIHOOD →</div>
          <div className="rmatrix" role="grid" aria-label="Risk matrix">
            {[5, 4, 3, 2, 1].map((l) => [1, 2, 3, 4, 5].map((i) => {
              const here = risks.filter((r) => r.likelihood === l && r.impact === i);
              return (
                <div key={`${l}${i}`} className="rcell" style={{ background: `${BAND_COLOR[bandOf(l * i)]}26`, borderColor: `${BAND_COLOR[bandOf(l * i)]}66` }} title={`L${l} × I${i} = ${l * i}`}>
                  {here.map((r) => <button key={r.id} className={r.id === sel.id ? "dot on" : "dot"} onClick={() => setSelId(r.id)} aria-label={`${r.id} ${r.asset}`}>{r.id}</button>)}
                </div>
              );
            }))}
          </div>
          <div className="axis-x">IMPACT →</div>
        </div>
        <div className="legend">{Object.entries(BAND_COLOR).map(([k, c]) => <span key={k}><i style={{ background: c }} />{k}</span>)}</div>

        <h4 className="sub">Selected risk · {sel.id}</h4>
        <p className="risk-title"><b>{sel.asset}</b>: {sel.threat}</p>
        <div className="controls">
          <label>Likelihood <b>{sel.likelihood}</b><input type="range" min="1" max="5" value={sel.likelihood} onChange={(e) => update({ likelihood: +e.target.value })} /></label>
          <label>Impact <b>{sel.impact}</b><input type="range" min="1" max="5" value={sel.impact} onChange={(e) => update({ impact: +e.target.value })} /></label>
          <label>Control effectiveness <b>{sel.effectiveness}%</b><input type="range" min="0" max="90" step="5" value={sel.effectiveness} onChange={(e) => update({ effectiveness: +e.target.value })} /></label>
          <label>Treatment
            <select value={sel.treatment} onChange={(e) => update({ treatment: e.target.value })}>{TREATMENTS.map((t) => <option key={t}>{t}</option>)}</select>
          </label>
        </div>
        <div className="score-row">
          <div><span>Inherent</span><b style={{ color: BAND_COLOR[bandOf(sel.likelihood * sel.impact)] }}>{sel.likelihood * sel.impact} · {bandOf(sel.likelihood * sel.impact)}</b></div>
          <div><span>Residual</span><b style={{ color: BAND_COLOR[bandOf(residualOf(sel))] }}>{residualOf(sel)} · {bandOf(residualOf(sel))}</b></div>
        </div>
        <p className="note"><b>Recommendation:</b> {recommend(sel)}</p>
        <p className="note">Control: {sel.control} · ISO/IEC 27001:2022 {sel.iso} · NIST CSF 2.0 {sel.csf}</p>
      </section>

      <section className="panel">
        <header className="panel-head"><h3>Risk register</h3><button className="btn" onClick={exportCsv}><Download size={14} /> CSV</button></header>
        <div className="table-wrap tall">
          <table><thead><tr><th>ID</th><th>Asset / threat</th><th>Inh.</th><th>Resid.</th><th>Treat.</th></tr></thead>
            <tbody>{rows.map((r) => (
              <tr key={r.id} className={r.id === sel.id ? "sel" : ""} onClick={() => setSelId(r.id)}>
                <td>{r.id}</td><td><b>{r.asset}</b><small>{r.threat}</small></td>
                <td><span className="score" style={{ background: `${BAND_COLOR[bandOf(r.score)]}33`, color: BAND_COLOR[bandOf(r.score)] }}>{r.score}</span></td>
                <td><span className="score" style={{ background: `${BAND_COLOR[bandOf(r.resid)]}33`, color: BAND_COLOR[bandOf(r.resid)] }}>{r.resid}</span></td>
                <td>{r.treatment}</td>
              </tr>))}</tbody></table>
        </div>
        <form className="add-risk" onSubmit={add}>
          <input placeholder="Asset (e.g. HR system)" value={draft.asset} onChange={(e) => setDraft({ ...draft, asset: e.target.value })} aria-label="Asset" />
          <input placeholder="Threat (e.g. insider data theft)" value={draft.threat} onChange={(e) => setDraft({ ...draft, threat: e.target.value })} aria-label="Threat" />
          <button className="btn" type="submit"><Plus size={14} /> Add risk</button>
        </form>
        <p className="note">Illustrative register for demonstrating method. Score = likelihood × impact; bands: 1–4 Low, 5–9 Medium, 10–16 High, 17–25 Critical. Residual = inherent × (1 − control effectiveness).</p>
      </section>
    </div>
  );
}
