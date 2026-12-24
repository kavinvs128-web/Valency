import { useState } from "react";
import { Seg } from "../organic/Primitives.jsx";
import { MolSvg } from "../organic/Mol.jsx";
import { zig } from "../organic/mols.js";
import { useOrg } from "../organic/ctx.js";
import { ChainDraw, Quick } from "./hcKit.jsx";
import { nameChain, numbering, condensed, formulaOf, rootOf } from "./hcLogic.js";

/* ============ name builder ============ */
export function NameBuilder() {
  const { award } = useOrg();
  const [fam, setFam] = useState("ene");
  const [n, setN] = useState(5);
  const [pos, setPos] = useState(2);
  const [br, setBr] = useState(0);
  const [seen, setSeen] = useState({});
  const nn = fam === "ane" ? n : Math.max(n, 2);
  const p = Math.min(pos, nn - 1);
  const ord = Array.from({ length: nn - 1 }, (_, k) => (fam !== "ane" && k + 1 === p ? (fam === "ene" ? 2 : 3) : 1));
  const brOk = (q) => nn >= 3 && q >= 2 && q <= nn - 1 && !(fam === "yne" && (q === p || q === p + 1));
  const b = br && brOk(br) ? [br] : [];
  const nm = nameChain(nn, ord, b);
  const num = numbering(nn, ord, b);
  const mark = (key) => {
    const s = { ...seen, [key]: true };
    setSeen(s);
    if (s.ene && s.yne && s.br) award("s2.builder", 10);
  };
  const setFamily = (f) => { setFam(f); mark(f); };
  const setBranch = (q) => { setBr(q); if (q) mark("br"); };
  return (
    <div className="og-lab">
      <div className="og-lab-head"><span className="og-lab-tag">Name builder</span><h4>Build a chain, then read its name</h4></div>
      <p className="og-lab-sub">Make an alkene, an alkyne and a molecule with a methyl branch to earn the XP. Watch which end the numbering starts from.</p>
      <Seg value={fam} onChange={setFamily} items={[{ v: "ane", l: "Alkane" }, { v: "ene", l: "Alkene" }, { v: "yne", l: "Alkyne" }]} />
      <div className="og-ctl" style={{ marginTop: 14 }}>
        <label className="og-ctl-l">Carbons in the longest chain: {nn}</label>
        <input type="range" className="og-range" min="1" max="8" value={nn} onChange={(e) => setN(+e.target.value)} />
      </div>
      {fam !== "ane" && nn > 2 && (
        <div className="og-ctl" style={{ marginTop: 12 }}>
          <label className="og-ctl-l">Multiple bond between carbon {p} and {p + 1} (counted from the left)</label>
          <div className="hc-chips">{Array.from({ length: nn - 1 }, (_, k) => <button key={k} className={`og-tabchip${p === k + 1 ? " on" : ""}`} onClick={() => setPos(k + 1)}>{k + 1}</button>)}</div>
        </div>
      )}
      {nn >= 3 && (
        <div className="og-ctl" style={{ marginTop: 12 }}>
          <label className="og-ctl-l">Methyl branch on carbon (left count)</label>
          <div className="hc-chips">
            <button className={`og-tabchip${!b.length ? " on" : ""}`} onClick={() => setBranch(0)}>none</button>
            {Array.from({ length: nn - 2 }, (_, k) => k + 2).map((q) => <button key={q} disabled={!brOk(q)} className={`og-tabchip${b[0] === q ? " on" : ""}`} onClick={() => setBranch(q)}>{q}</button>)}
          </div>
        </div>
      )}
      <div className="hc-visual"><ChainDraw n={nn} orders={ord} branches={b} numbers={num.useRight ? "right" : "left"} /></div>
      <div className="hc-namebox">
        <small>IUPAC name</small><b>{nm}</b>
        <div className="hc-nm-row"><span><small>Condensed</small><i className="og-mono">{condensed(nn, ord, b)}</i></span><span><small>Formula</small><i className="og-mono">{formulaOf(nn, ord, b)}</i></span><span><small>Numbered from</small><i>{num.useRight ? "the right end" : "the left end"}</i></span></div>
        {fam !== "ane" && nn > 2 && num.useRight && <p className="hc-small">Counting from the left would give the multiple bond locant {num.left.mult}, from the right only {num.right.mult}. The lowest number wins, so the numbers run right to left.</p>}
      </div>
    </div>
  );
}

/* ============ data for the numbering and naming rounds ============ */
const spec = (n, orders, branches = []) => ({ n, orders, branches });
const O = (n, k, t) => Array.from({ length: n - 1 }, (_, i) => (i + 1 === k ? t : 1));

const NUM_ITEMS = [
  spec(5, O(5, 4, 2)), spec(6, O(6, 3, 3)), spec(6, O(6, 2, 3)), spec(5, O(5, 1, 1), [4]),
  spec(5, O(5, 1, 2), [4]), spec(4, O(4, 2, 2)), spec(6, O(6, 1, 1), [2, 5]), spec(7, O(7, 5, 2)),
].map((s) => {
  const nu = numbering(s.n, s.orders, s.branches);
  const same = nu.left.mult === nu.right.mult && nu.left.subs.join() === nu.right.subs.join();
  const nm = nameChain(s.n, s.orders, s.branches);
  const a = same ? 2 : nu.useRight ? 1 : 0;
  const hasMult = s.orders.some((o) => o > 1);
  const why = same
    ? `The chain is symmetrical, so both ends give the same locants. The name is ${nm}.`
    : hasMult && nu.left.mult !== nu.right.mult
      ? `The multiple bond comes first: from the ${nu.useRight ? "right" : "left"} it gets locant ${nu.chosen.mult}, from the other end ${nu.useRight ? nu.left.mult : nu.right.mult}. Name: ${nm}.`
      : `The multiple bond is level, so the substituent decides: locant ${nu.chosen.subs.join(",")} beats ${(nu.useRight ? nu.left : nu.right).subs.join(",")}. Name: ${nm}.`;
  return { q: "Which end should the numbering start from?", options: ["The left end", "The right end", "Either end: both give the same locants"], a, why, visual: () => <ChainDraw n={s.n} orders={s.orders} branches={s.branches} /> };
});

const NAME_SPECS = [
  spec(5, O(5, 2, 2)), spec(3, [1, 1], [2]), spec(4, O(4, 1, 3)), spec(6, [1, 1, 1, 1, 1], [3]),
  spec(6, O(6, 2, 3)), spec(4, O(4, 2, 2), [2]), spec(5, O(5, 1, 2), [4]), spec(4, [1, 1, 1], [2, 3]),
];
const NAME_ITEMS = NAME_SPECS.map((s) => {
  const correct = nameChain(s.n, s.orders, s.branches);
  const pool = new Set();
  const numbered = numbering(s.n, s.orders, s.branches);
  pool.add(nameChain(s.n, s.orders, s.branches, !numbered.useRight));
  const alt = s.orders.map((o) => (o === 2 ? 3 : o === 3 ? 2 : o));
  if (s.orders.some((o) => o > 1)) pool.add(nameChain(s.n, alt, s.branches));
  else pool.add(nameChain(s.n, s.orders.map((o, k) => (k === 0 ? 2 : o)), s.branches));
  pool.add(s.n > 3 ? nameChain(s.n - 1, s.orders.slice(0, -1), s.branches.filter((x) => x < s.n)) : rootOf(s.n + 1) + "ane");
  pool.add(s.n < 8 ? nameChain(s.n + 1, [...s.orders, 1], s.branches) : correct + "x");
  pool.delete(correct);
  const wrong = [...pool].slice(0, 3);
  const numbering2 = numbering(s.n, s.orders, s.branches);
  return {
    q: "What is the IUPAC name of this compound?",
    visual: () => <ChainDraw n={s.n} orders={s.orders} branches={s.branches} />,
    options: [correct, ...wrong], a: 0,
    why: `Longest chain: ${s.n} carbons (${rootOf(s.n)}-). ${s.orders.some((o) => o > 1) ? `The multiple bond sets the numbering (locant ${numbering2.chosen.mult}). ` : ""}${s.branches.length ? `Methyl groups are at ${numbering2.chosen.subs.join(",")}. ` : ""}Name: ${correct}.`,
  };
});

/* ============ isomer cards ============ */
const mk = (labels, br) => zig(labels, br ? { br } : {});
const N = (k) => Array(k).fill(null);
const ISO = {
  c4: { l: "C₄H₁₀", note: "2 isomers", list: [
    { name: "butane (n-butane)", bp: -0.5, mol: mk(N(4)) },
    { name: "2-methylpropane", bp: -11.7, mol: mk(N(3), { 1: [[null]] }) }] },
  c5: { l: "C₅H₁₂", note: "3 isomers", list: [
    { name: "pentane", bp: 36, mol: mk(N(5)) },
    { name: "2-methylbutane", bp: 28, mol: mk(N(4), { 1: [[null]] }) },
    { name: "2,2-dimethylpropane", bp: 9.5, mol: mk(N(3), { 1: [[null], [null]] }) }] },
  c6: { l: "C₆H₁₄", note: "5 isomers", list: [
    { name: "hexane", bp: 69, mol: mk(N(6)) },
    { name: "3-methylpentane", bp: 63, mol: mk(N(5), { 2: [[null]] }) },
    { name: "2-methylpentane", bp: 60, mol: mk(N(5), { 1: [[null]] }) },
    { name: "2,3-dimethylbutane", bp: 58, mol: mk(N(4), { 1: [[null]], 2: [[null]] }) },
    { name: "2,2-dimethylbutane", bp: 50, mol: mk(N(4), { 1: [[null], [null]] }) }] },
};

export function IsomerCards() {
  const { award } = useOrg();
  const [k, setK] = useState("c4");
  const [seen, setSeen] = useState({ c4: true });
  const S = ISO[k];
  const maxBp = Math.max(...S.list.map((x) => x.bp)), minBp = Math.min(...S.list.map((x) => x.bp));
  const go = (v) => { setK(v); const s = { ...seen, [v]: true }; setSeen(s); if (s.c4 && s.c5 && s.c6) award("s2.isomers", 10); };
  return (
    <div className="og-lab">
      <div className="og-lab-head"><span className="og-lab-tag">Isomer gallery</span><h4>Same formula, different chains</h4></div>
      <p className="og-lab-sub">Chain isomerism starts at butane. Look at all three formulas to earn the XP, and compare the boiling points.</p>
      <Seg value={k} onChange={go} items={Object.entries(ISO).map(([v, x]) => ({ v, l: `${x.l} · ${x.note}` }))} />
      <div className="hc-isogrid">
        {S.list.map((x) => (
          <div className="hc-isocard" key={x.name}>
            <MolSvg mol={x.mol} maxW={190} />
            <b>{x.name}</b>
            <div className="hc-bpbar"><div style={{ width: `${12 + 88 * ((x.bp - minBp) / (maxBp - minBp || 1))}%` }} /></div>
            <small>boiling point {x.bp} °C</small>
          </div>
        ))}
      </div>
      <p className="hc-small">The straighter chain boils higher. Branching makes the molecule more compact, so there is less surface contact and weaker London forces between molecules.</p>
    </div>
  );
}

export function NumberingRound() {
  return <Quick tag="Numbering" title="Which end do we count from?" sub="Five right answers earn the XP. The rule: lowest locant to the multiple bond first, then to the substituents." items={NUM_ITEMS} awardKey="s2.numbering" need={5} />;
}
export function NamingRound() {
  return <Quick tag="Naming" title="Name the compound" sub="Five right answers earn the XP." items={NAME_ITEMS} awardKey="s2.naming" need={5} />;
}
