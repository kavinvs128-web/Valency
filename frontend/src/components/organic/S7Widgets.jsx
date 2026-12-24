import { useState } from "react";
import { Reveal } from "./Primitives.jsx";
import { useOrg } from "./ctx.js";

/* ============ organic street ============ */
const STREET = [
  { e: "💊", n: "Aspirin tablet", g: "Ester and carboxylic acid on a benzene ring", t: "Medicine", d: "Acetylsalicylic acid is aromatic, with –COO– (ester) and –COOH (acid) groups." },
  { e: "⛽", n: "Petrol and LPG", g: "Alkanes", t: "Fuel", d: "Petrol is a mixture of liquid alkanes (about C₅ to C₁₀). LPG is mostly propane and butane. Both release energy when burned." },
  { e: "🛍️", n: "Polythene bag", g: "Made from ethene (an alkene)", t: "Plastic", d: "Thousands of C=C ethene molecules join into a long chain, polyethene. The double bond is what lets them link." },
  { e: "🍬", n: "Sugar", g: "Many –OH (alcohol) groups", t: "Food", d: "Glucose and sucrose carry several –OH groups, which is why they dissolve so well in water." },
  { e: "🥗", n: "Vinegar", g: "Ethanoic acid (–COOH)", t: "Food", d: "Vinegar is a few percent ethanoic acid in water. The –COOH group makes it sour and acidic." },
  { e: "🍌", n: "Ripening fruit", g: "Ethene (C=C)", t: "Nature", d: "Fruits release ethene gas, a plant hormone that speeds up ripening." },
  { e: "💅", n: "Nail polish remover", g: "Propanone (ketone, C=O)", t: "Household", d: "Propanone, also called acetone, dissolves nail polish. A C=O between two carbons marks a ketone." },
  { e: "🧴", n: "Hand sanitiser", g: "Ethanol or propan-2-ol (alcohol, –OH)", t: "Household", d: "The alcohol –OH group is why these liquids mix with water and kill germs on skin." },
];
export function OrganicStreet() {
  const { award } = useOrg();
  const [seen, setSeen] = useState({});
  const [sel, setSel] = useState(null);
  const open = (i) => {
    setSel(i);
    const s = { ...seen, [i]: true };
    setSeen(s);
    if (Object.keys(s).length === STREET.length) award("s7.street", 10);
  };
  const x = sel != null ? STREET[sel] : null;
  return (
    <div className="og-lab">
      <div className="og-lab-head"><span className="og-lab-tag">Explore</span><h4>Organic street: it is all around you</h4></div>
      <p className="og-lab-sub">Tap each shop item to find the organic chemistry inside it. Visit all {STREET.length}. <b>{Object.keys(seen).length} / {STREET.length}</b></p>
      <div className="og-street">
        {STREET.map((s, i) => (
          <button key={s.n} className={`og-shop${sel === i ? " on" : ""}${seen[i] ? " seen" : ""}`} onClick={() => open(i)}>
            <span className="e">{s.e}</span><span className="n">{s.n}</span>
          </button>
        ))}
      </div>
      {x && (
        <div className="og-msg info og-street-card">
          <div className="og-chip sky" style={{ marginBottom: 6 }}>{x.t}</div>
          <h4 style={{ margin: "4px 0" }}>{x.e} {x.n}</h4>
          <p style={{ margin: "0 0 4px" }}><b>Key group:</b> {x.g}</p>
          <p style={{ margin: 0, color: "var(--mut)" }}>{x.d}</p>
        </div>
      )}
    </div>
  );
}

/* ============ memory sheet ============ */
const FORMULAS = [
  { f: "Alkane", v: "CₙH₂ₙ₊₂" }, { f: "Alkene", v: "CₙH₂ₙ" }, { f: "Alkyne", v: "CₙH₂ₙ₋₂" },
  { f: "Alcohol", v: "CₙH₂ₙ₊₁OH" }, { f: "Carboxylic acid", v: "CₙH₂ₙ₊₁COOH" },
  { f: "Successive members differ by", v: "CH₂ = 14 u" },
  { f: "Bond angles", v: "sp³ 109.5° · sp² 120° · sp 180°" },
  { f: "%C", v: "(12/44) × (m CO₂ / m) × 100" }, { f: "%H", v: "(2/18) × (m H₂O / m) × 100" },
  { f: "Rf", v: "spot distance ÷ solvent-front distance" },
];
export function MemorySheet() {
  return (
    <div className="og-lab">
      <div className="og-lab-head"><span className="og-lab-tag">Cheat sheet</span><h4>Formulae to know</h4></div>
      <div className="og-formgrid">
        {FORMULAS.map((x) => <div key={x.f} className="og-formcell"><span>{x.f}</span><b className="og-mono">{x.v}</b></div>)}
      </div>
    </div>
  );
}

/* ============ short answers with model answers ============ */
const SHORT = [
  { q: "Name CH₃CH(CH₃)CH₂CH₃.", a: "2-Methylbutane. The longest chain has 4 carbons (butane) and the methyl group is on carbon 2." },
  { q: "Name CH₂=CHCH₂CH₃.", a: "But-1-ene. Four carbons, a double bond starting at carbon 1." },
  { q: "Name CH₃CH₂COOH.", a: "Propanoic acid. Three carbons including the –COOH carbon, with the suffix –oic acid." },
  { q: "Write two isomers of C₄H₁₀.", a: "Butane (CH₃CH₂CH₂CH₃) and 2-methylpropane (CH₃CH(CH₃)CH₃). They are chain isomers." },
  { q: "Identify the functional groups of CH₃CHO, CH₃COCH₃, CH₃COOH and CH₃NH₂.", a: "Aldehyde, ketone, carboxylic acid and amine, in that order." },
  { q: "0.25 g of a compound gives 0.55 g of CO₂. Find the percentage of carbon.", a: "%C = (12/44) × (0.55/0.25) × 100 = 60.0 %." },
  { q: "A spot travels 3.2 cm and the solvent front 8.0 cm. Find Rf.", a: "Rf = 3.2 / 8.0 = 0.40." },
  { q: "Why was Wöhler's 1828 synthesis of urea important?", a: "He made urea, an organic compound, from ammonium cyanate, an inorganic one. It showed organic compounds can be made in the lab without a living organism." },
];
export function ShortAnswers() {
  return (
    <div className="og-lab">
      <div className="og-lab-head"><span className="og-lab-tag">Exam practice</span><h4>Short answers: write first, then reveal</h4></div>
      <p className="og-lab-sub">Say or write your answer before opening the model answer. That is how it sticks.</p>
      <div className="og-shorts">
        {SHORT.map((x, i) => (
          <div key={i} className="og-short">
            <div className="og-short-q"><b>{i + 1}.</b> {x.q}</div>
            <Reveal label="Show the model answer">{x.a}</Reveal>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ============ self-evaluation ============ */
const CHECKS = [
  "I can explain why carbon forms so many compounds.",
  "I can classify a compound as open-chain, alicyclic, aromatic or heterocyclic.",
  "I can recognise the 13 functional groups.",
  "I can give the general formula of a homologous series and explain the 14 u difference.",
  "I can name simple compounds by IUPAC rules.",
  "I can draw a compound in molecular, condensed, structural and skeletal form.",
  "I can identify chain, position, functional, metamerism, tautomerism, cis–trans and optical isomers.",
  "I can describe Lassaigne's test and the colour for each element.",
  "I can calculate % of carbon and hydrogen from CO₂ and H₂O masses.",
  "I can choose the right purification method and calculate an Rf value.",
];
export function SelfCheck() {
  const { award } = useOrg();
  const [on, setOn] = useState({});
  const tog = (i) => {
    const n = { ...on, [i]: !on[i] };
    setOn(n);
    if (Object.values(n).filter(Boolean).length === CHECKS.length) award("s7.self", 10);
  };
  const c = Object.values(on).filter(Boolean).length;
  return (
    <div className="og-lab">
      <div className="og-lab-head"><span className="og-lab-tag">Reflect</span><h4>Self-evaluation checklist</h4></div>
      <p className="og-lab-sub">Tick only what you could do without looking. Anything unticked is your revision list. <b>{c} / {CHECKS.length}</b></p>
      <ul className="og-checklist">
        {CHECKS.map((t, i) => (
          <li key={t}><label><input type="checkbox" checked={!!on[i]} onChange={() => tog(i)} /> <span>{t}</span></label></li>
        ))}
      </ul>
    </div>
  );
}


