import { useState } from "react";
import { Readout } from "../gaseous/LawWidgets.jsx";
import { Chips } from "../hydrogen/shared.jsx";
import { MO_SPECIES, fillMO, moStats } from "./model.js";

/* Energy-level diagram for the valence molecular orbitals. Electrons are added one at a time. */
export function MOLab() {
  const [id, setId] = useState("o2");
  const [placed, setPlaced] = useState(12);
  const sp = MO_SPECIES.find((x) => x.id === id);
  const full = moStats(fillMO(sp.order, sp.e));
  const levels = fillMO(sp.order, placed);
  const cur = moStats(levels);
  const isH = sp.order === "H";
  const ys = isH ? [250, 110] : levels.map((_, k) => 300 - k * 46);
  const complete = placed === sp.e;
  const pick = (v) => { setId(v); setPlaced(MO_SPECIES.find((x) => x.id === v).e); };

  const orbX = (lv, j) => (lv.n === 1 ? 280 : 280 + (j === 0 ? -32 : 32));
  // atomic orbital levels drawn on the left (A) and mirrored on the right (B)
  const atomLines = isH
    ? [{ y: 180, xs: [[60, 130]], label: "1s" }]
    : [{ y: 277, xs: [[60, 130]], label: "2s" }, { y: 139, xs: [[30, 58], [66, 94], [102, 130]], label: "2p" }];
  const mx = (side, x) => (side === 0 ? x : 560 - x);

  return (
    <div className="pc-panel">
      <Chips items={MO_SPECIES.map((x) => ({ id: x.id, label: x.name }))} value={id} onChange={pick} />
      <svg viewBox="0 0 560 340" className="cb-mo-svg" role="img" aria-label={`Molecular orbital diagram of ${sp.name} with ${placed} of ${sp.e} valence electrons placed`}>
        <text x="22" y="334" className="cb-bh-ax">energy ↑</text>
        <line x1="14" x2="14" y1="322" y2="40" className="cb-axis" />
        {[0, 1].map((side) => atomLines.map((a) => (
          <g key={`${side}${a.label}`}>
            {a.xs.map(([x1, x2], k) => <line key={k} x1={mx(side, x1)} x2={mx(side, x2)} y1={a.y} y2={a.y} className="cb-mo-lvl atom" />)}
            <text x={mx(side, 30)} y={a.y - 10} textAnchor={side === 0 ? "start" : "end"} className="cb-mo-lbl">{a.label}</text>
          </g>
        )))}
        {levels.map((lv, k) => {
          const y0 = isH ? 180 : lv.id === "s2" || lv.id === "s2a" ? 277 : 139;
          const gl = lv.n === 1 ? 254 : 222, gr = lv.n === 1 ? 306 : 338;
          return (
            <g key={`g${k}`}>
              <line x1="132" x2={gl} y1={y0} y2={ys[k]} className="cb-mo-guide" />
              <line x1="428" x2={gr} y1={y0} y2={ys[k]} className="cb-mo-guide" />
            </g>
          );
        })}
        {levels.map((lv, k) => (
          <g key={lv.id}>
            {lv.occ.map((o, j) => {
              const x = orbX(lv, j);
              return (
                <g key={j}>
                  <line x1={x - 24} x2={x + 24} y1={ys[k]} y2={ys[k]} className={`cb-mo-lvl${lv.anti ? " anti" : ""}`} />
                  {o >= 1 && <text x={x - (o === 2 ? 11 : 4)} y={ys[k] - 6} className={`cb-spin${lv.anti ? " anti" : ""}`}>↑</text>}
                  {o === 2 && <text x={x + 3} y={ys[k] - 6} className={`cb-spin${lv.anti ? " anti" : ""}`}>↓</text>}
                </g>
              );
            })}
            <text x={lv.n === 1 ? 312 : 352} y={ys[k] + 4} className={`cb-mo-lbl${lv.anti ? " anti" : ""}`}>{lv.label}</text>
          </g>
        ))}
      </svg>
      <div className="pc-row">
        <button className="pc-btn" disabled={complete} onClick={() => setPlaced((n) => n + 1)}>Add an electron ({placed} of {sp.e})</button>
        <button className="pc-btn ghost" disabled={complete} onClick={() => setPlaced(sp.e)}>Fill all</button>
        <button className="pc-btn ghost" onClick={() => setPlaced(0)}>Empty it</button>
      </div>
      <Readout items={[["Bonding e⁻ (Nb)", String(cur.Nb), "#22d3ee"], ["Antibonding e⁻ (Na)", String(cur.Na), "#fb923c"], ["Bond order", complete ? String(full.order) : `(${cur.Nb} − ${cur.Na}) ÷ 2 = ${(cur.Nb - cur.Na) / 2}`, "#4ade80"], ["Unpaired e⁻", String(cur.unpaired), "#a78bfa"]]} />
      {complete && (
        <div className="pc-callout al-pop" key={id}>
          <div className="pc-callout-label">Bond order {full.order} · {full.para ? "paramagnetic" : "diamagnetic"}</div>
          <p>
            <b>{sp.name}:</b>{" "}
            {full.order <= 0 ? `Bonding and antibonding electrons cancel (${full.Nb} − ${full.Na} = 0): ${sp.name} is not stable in the simple MO model. ` : `Bond order = (${full.Nb} − ${full.Na}) ÷ 2 = ${full.order}. `}
            {full.para ? `${full.unpaired} unpaired electron${full.unpaired > 1 ? "s" : ""}: it is attracted into a magnetic field (paramagnetic).` : "All electrons are paired: it is slightly repelled by a magnetic field (diamagnetic)."}
          </p>
        </div>
      )}
      <div className="pc-callout purple"><p>{sp.order === "OO"
        ? "For O₂ and F₂ the σ(2p) orbital lies below π(2p). Electrons fill the levels from the bottom up (Aufbau), two per orbital (Pauli), and spread out over equal-energy orbitals first (Hund)."
        : sp.order === "NN"
          ? `For B₂, C₂ and N₂ the π(2p) orbitals lie below σ(2p).${sp.hetero ? " CO and NO are shown with the N₂ ordering as a simplified model (extra)." : ""} Electrons fill from the bottom up, and spread out over equal-energy orbitals first (Hund's rule).`
          : "For H₂ and He₂ only the 1s orbitals take part. Two electrons go into σ(1s); further electrons must go into the antibonding σ*(1s)."}</p></div>
      <p className="pc-note">Only the valence electrons are drawn; filled inner shells cancel out. Hund's rule: equal-energy orbitals each get one electron before any gets two.</p>
    </div>
  );
}

