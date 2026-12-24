import { useState } from "react";
import { SpecSvg, MolSvg } from "./Mol.jsx";
import { Seg } from "./Primitives.jsx";
import { useOrg, shuffle } from "./ctx.js";
import { ROOTS, nameOf, explain, formulaOf, validate, layoutSpec, randomSpec } from "./chem.js";
import { hCount } from "./mols.js";

const chainSpec = (n) => ({ n, bond: null, grp: null, subs: [] });
const joinParts = (parts) => parts.map((p) => p.s).join("");

/* ---------- coloured name display ---------- */
export function NameParts({ parts }) {
  return (
    <span className="og-nameparts">
      {parts.map((p, i) => <span key={i} className={`np-${p.t}`}>{p.s}</span>)}
    </span>
  );
}

/* ============ Root race ============ */
export function RootRace() {
  const { award } = useOrg();
  const [q, setQ] = useState(() => makeRootQ());
  const [score, setScore] = useState({ ok: 0, tot: 0 });
  const [res, setRes] = useState(null);

  function makeRootQ() {
    const n = 1 + Math.floor(Math.random() * 8);
    const toName = Math.random() < 0.6;
    const wrong = shuffle([1, 2, 3, 4, 5, 6, 7, 8].filter((x) => x !== n)).slice(0, 3);
    return { n, toName, opts: shuffle([n, ...wrong]) };
  }
  const choose = (v) => {
    if (res) return;
    const ok = v === q.n;
    const next = { ok: score.ok + (ok ? 1 : 0), tot: score.tot + 1 };
    setScore(next);
    setRes(ok);
    if (next.ok >= 8) award("s3.root", 10);
  };
  const again = () => { setQ(makeRootQ()); setRes(null); };
  const root = ROOTS[q.n];

  return (
    <div className="og-lab">
      <div className="og-lab-head"><span className="og-lab-tag">Warm-up</span><h4>Root race</h4></div>
      <p className="og-lab-sub">The root tells you how many carbons are in the longest chain. Answer 8 correctly to win the race.</p>
      <div className="og-race"><div style={{ width: `${Math.min(100, (score.ok / 8) * 100)}%` }} /><span>{score.ok} / 8</span></div>
      {q.toName ? (
        <div className="og-grid2" style={{ alignItems: "center", marginTop: 14 }}>
          <div className="og-mol-box" style={{ minHeight: 120 }}><SpecSvg spec={chainSpec(q.n)} maxW={Math.max(150, q.n * 60)} label={`${q.n} carbon chain`} /></div>
          <div>
            <div className="og-q">How many carbons are in this chain? Pick the root.</div>
            <div className="og-opts">
              {q.opts.map((v) => <button key={v} className={`og-opt${res !== null && v === q.n ? " right" : ""}`} onClick={() => choose(v)}>{ROOTS[v]}-</button>)}
            </div>
          </div>
        </div>
      ) : (
        <div style={{ marginTop: 14 }}>
          <div className="og-q">The root is <span className="og-rootword">{root}-</span>. How many carbons?</div>
          <div className="og-opts og-opts-row">
            {q.opts.map((v) => <button key={v} className={`og-opt${res !== null && v === q.n ? " right" : ""}`} onClick={() => choose(v)}>{v} carbon{v > 1 ? "s" : ""}</button>)}
          </div>
        </div>
      )}
      {res !== null && (
        <div className={`og-msg ${res ? "ok" : "no"}`}>
          {res ? "Correct!" : `Not quite: ${root}- means ${q.n} carbon${q.n > 1 ? "s" : ""}.`}
          <div style={{ marginTop: 8 }}><button className="og-btn small" onClick={again}>Next</button></div>
        </div>
      )}
      <div className="og-mnemonic"><b>Remember:</b> Meth · Eth · Prop · But (1–4) are the old names. After that, Greek: pent (5), hex (6), hept (7), oct (8), non (9), dec (10).</div>
    </div>
  );
}

/* ============ Name machine ============ */
const GROUP_ITEMS = [
  { v: "none", l: "none" }, { v: "ol", l: "–OH" }, { v: "al", l: "–CHO" }, { v: "one", l: "C=O" }, { v: "oic", l: "–COOH" },
];
const BOND_ITEMS = [{ v: "1", l: "all single" }, { v: "2", l: "C=C" }, { v: "3", l: "C≡C" }];
const SUB_ITEMS = [{ v: "none", l: "none" }, { v: "CH3", l: "–CH₃" }, { v: "Cl", l: "–Cl" }, { v: "Br", l: "–Br" }];

function PosChips({ n, value, onChange, max = n, label }) {
  return (
    <div className="og-pos">
      <span className="og-pos-l">{label}</span>
      {Array.from({ length: max }, (_, i) => i + 1).map((p) => (
        <button key={p} className={`og-poschip${p === value ? " on" : ""}`} onClick={() => onChange(p)}>{p}</button>
      ))}
    </div>
  );
}

function specFrom(st) {
  const n = st.n;
  const bond = st.bond === "1" ? null : { type: +st.bond, pos: Math.min(st.bondPos, n - 1) };
  const grp = st.grp === "none" ? null : { type: st.grp, pos: st.grp === "al" || st.grp === "oic" ? (st.grpPos <= (n + 1) / 2 ? 1 : n) : Math.min(st.grpPos, n) };
  const subs = st.subs.filter((s) => s.type !== "none").map((s) => ({ type: s.type, pos: Math.min(s.pos, n) }));
  return { n, bond, grp, subs };
}

export function NameMachine() {
  const { award } = useOrg();
  const [st, setSt] = useState({ n: 4, bond: "1", bondPos: 1, grp: "none", grpPos: 1, subs: [{ type: "none", pos: 2 }, { type: "none", pos: 3 }] });
  const [target, setTarget] = useState(null);
  const [won, setWon] = useState(0);
  const apply = (next) => {
    setSt(next);
    if (target && !target.counted) {
      const sp = specFrom(next);
      if (!validate(sp) && nameOf(sp).name === target.name) {
        setTarget({ ...target, counted: true });
        const w = won + 1;
        setWon(w);
        if (w >= 2) award("s3.machine", 15);
      }
    }
  };
  const set = (patch) => apply({ ...st, ...patch });
  const setSub = (i, patch) => apply({ ...st, subs: st.subs.map((x, k) => (k === i ? { ...x, ...patch } : x)) });

  const spec = specFrom(st);
  const err = validate(spec);
  const nm = err ? null : nameOf(spec);
  const f = err ? null : formulaOf(spec);
  const steps = err ? [] : explain(spec);
  const mol = err ? null : layoutSpec(spec);
  const marks = {};
  if (mol && nm) for (let i = 1; i <= spec.n; i++) marks[i - 1] = { text: String(nm.reverse ? spec.n + 1 - i : i), color: "var(--amber)" };

  const reached = !!(target && nm && nm.name === target.name);
  const startChallenge = () => {
    const rnd = Math.random;
    let sp = randomSpec(rnd);
    let guard = 0;
    while (((sp.subs.length + (sp.bond ? 1 : 0) + (sp.grp ? 1 : 0)) > 2 || (sp.bond && sp.bond.type === 3) || sp.n > 6) && guard++ < 200) sp = randomSpec(rnd);
    setTarget({ name: nameOf(sp).name, formula: formulaOf(sp).text, counted: false });
  };

  return (
    <div className="og-lab">
      <div className="og-lab-head"><span className="og-lab-tag">Build &amp; name</span><h4>The IUPAC name machine</h4></div>
      <p className="og-lab-sub">Set the chain, the bond, the main group and up to two side groups. The machine draws it, numbers it and writes the name.</p>

      <div className="og-machine">
        <div className="og-controls">
          <div className="og-ctl">
            <span className="og-ctl-l">1 · Carbons in the chain</span>
            <div className="og-stepper">
              <button className="og-btn ghost small" onClick={() => set({ n: Math.max(1, st.n - 1) })} aria-label="fewer carbons">−</button>
              <b>{st.n}</b>
              <button className="og-btn ghost small" onClick={() => set({ n: Math.min(8, st.n + 1) })} aria-label="more carbons">+</button>
              <span className="og-ctl-note">{ROOTS[st.n]}-</span>
            </div>
          </div>
          <div className="og-ctl">
            <span className="og-ctl-l">2 · Carbon–carbon bonds</span>
            <Seg value={st.bond} onChange={(v) => set({ bond: v })} items={BOND_ITEMS} small />
            {st.bond !== "1" && st.n > 1 && <PosChips n={st.n} max={st.n - 1} label="starts at C" value={Math.min(st.bondPos, st.n - 1)} onChange={(p) => set({ bondPos: p })} />}
          </div>
          <div className="og-ctl">
            <span className="og-ctl-l">3 · Main functional group</span>
            <Seg value={st.grp} onChange={(v) => set({ grp: v })} items={GROUP_ITEMS} small />
            {(st.grp === "ol" || st.grp === "one") && <PosChips n={st.n} label="on C" value={Math.min(st.grpPos, st.n)} onChange={(p) => set({ grpPos: p })} />}
            {(st.grp === "al" || st.grp === "oic") && <PosChips n={st.n} max={2} label="end" value={st.grpPos <= (st.n + 1) / 2 ? 1 : 2} onChange={(p) => set({ grpPos: p === 1 ? 1 : st.n })} />}
            {(st.grp === "al" || st.grp === "oic") && <div className="og-ctl-note" style={{ marginTop: 4 }}>chips: 1 = left end, 2 = right end</div>}
          </div>
          {st.subs.map((s, i) => (
            <div className="og-ctl" key={i}>
              <span className="og-ctl-l">{4 + i} · Side group {i + 1}</span>
              <Seg value={s.type} onChange={(v) => setSub(i, { type: v })} items={SUB_ITEMS} small />
              {s.type !== "none" && <PosChips n={st.n} label="on C" value={Math.min(s.pos, st.n)} onChange={(p) => setSub(i, { pos: p })} />}
            </div>
          ))}
        </div>

        <div className="og-output">
          <div className="og-mol-box" style={{ minHeight: 200 }}>
            {mol ? <SpecSvg spec={spec} marks={marks} maxW={420} label={nm.name} /> : <div className="og-msg no" style={{ margin: 0 }}>{err}</div>}
          </div>
          {nm && (
            <>
              <div className="og-bigname"><NameParts parts={nm.parts} /></div>
              <div className="og-legend"><span className="np-prefix">side groups</span><span className="np-root">root</span><span className="np-mid">bond type</span><span className="np-suffix">main group</span></div>
              <div className="og-mono og-bigformula">{f.text}</div>
              <small className="og-ctl-note">The amber numbers on the drawing show the IUPAC numbering the machine chose.</small>
            </>
          )}
        </div>
      </div>

      {nm && (
        <ol className="og-explain">
          {steps.map((s) => <li key={s.step}><b>{s.title}.</b> {s.text}</li>)}
        </ol>
      )}

      <div className="og-challenge">
        {!target ? (
          <button className="og-btn" onClick={startChallenge}>🎯 Challenge: build a molecule from its name</button>
        ) : (
          <div className={`og-msg ${reached ? "ok" : "info"}`}>
            <b>Build this compound:</b> <span className="og-mono">{target.name}</span> <small>(formula {target.formula})</small>
            {reached ? <div style={{ marginTop: 8 }}><b>Matched!</b> The machine gives exactly that name. <button className="og-btn small" onClick={startChallenge}>Another one</button></div>
              : <div style={{ marginTop: 6, color: "var(--mut)" }}>Change the controls until the name above matches. Hint: the root gives the chain length, the ending gives the main group.</div>}
          </div>
        )}
      </div>
    </div>
  );
}

/* ============ Name detective ============ */
function makeDetective() {
  const rnd = Math.random;
  let spec = randomSpec(rnd);
  let guard = 0;
  while (spec.subs.length > 1 && guard++ < 60) spec = randomSpec(rnd);
  const nm = nameOf(spec);
  const right = nm.name;
  const wrong = new Set();
  // wrong numbering direction
  const forced = nameOf(spec, nm.reverse ? "fwd" : "rev");
  if (forced.name !== right) wrong.add(forced.name);
  // wrong root: one carbon more / fewer
  for (const d of [1, -1]) {
    const r = ROOTS[spec.n + d];
    if (r) {
      const parts = nm.parts.map((p) => (p.t === "root" ? { ...p, s: r } : p));
      const w = joinParts(parts);
      if (w !== right) wrong.add(w);
    }
  }
  // names of other random structures
  let tries = 0;
  while (wrong.size < 3 && tries++ < 60) {
    const o = nameOf(randomSpec(rnd)).name;
    if (o !== right) wrong.add(o);
  }
  const opts = shuffle([right, ...[...wrong].slice(0, 3)]);
  return { spec, nm, right, opts };
}

export function NameDetective() {
  const { award } = useOrg();
  const [q, setQ] = useState(makeDetective);
  const [picked, setPicked] = useState(null);
  const [score, setScore] = useState(0);

  const choose = (o) => {
    if (picked) return;
    setPicked(o);
    if (o === q.right) {
      const s = score + 1;
      setScore(s);
      if (s >= 5) award("s3.detective", 15);
    }
  };
  const next = () => { setQ(makeDetective()); setPicked(null); };
  const steps = explain(q.spec);

  return (
    <div className="og-lab">
      <div className="og-lab-head"><span className="og-lab-tag">Detective</span><h4>Name the molecule</h4></div>
      <p className="og-lab-sub">Look at the skeleton and choose the correct IUPAC name. Some wrong options use the wrong numbering direction. Get 5 right to close the case. <b>Solved: {score}</b></p>
      <div className="og-grid2" style={{ alignItems: "center" }}>
        <div className="og-mol-box" style={{ minHeight: 190 }}><SpecSvg spec={q.spec} maxW={400} label="molecule to name" /></div>
        <div className="og-opts">
          {q.opts.map((o) => (
            <button key={o} className={`og-opt${picked ? (o === q.right ? " right" : o === picked ? " wrong" : " dim") : ""}`} disabled={!!picked} onClick={() => choose(o)}>{o}</button>
          ))}
        </div>
      </div>
      {picked && (
        <div className={`og-msg ${picked === q.right ? "ok" : "no"}`}>
          <b>{picked === q.right ? "Correct." : "Not this time."}</b> The answer is <b>{q.right}</b> ({formulaOf(q.spec).text}).
          <ol className="og-explain" style={{ marginTop: 10 }}>{steps.slice(0, 4).map((s) => <li key={s.step}><b>{s.title}.</b> {s.text}</li>)}</ol>
          <button className="og-btn small" onClick={next}>Next molecule</button>
        </div>
      )}
    </div>
  );
}

/* ============ four ways to draw ============ */
const WAYS = [
  { id: "butan1ol", spec: { n: 4, bond: null, grp: { type: "ol", pos: 1 }, subs: [] }, condensed: "CH₃CH₂CH₂CH₂OH" },
  { id: "methylbutane", spec: { n: 4, bond: null, grp: null, subs: [{ type: "CH3", pos: 2 }] }, condensed: "CH₃CH(CH₃)CH₂CH₃" },
  { id: "butene", spec: { n: 4, bond: { type: 2, pos: 1 }, grp: null, subs: [] }, condensed: "CH₂=CHCH₂CH₃" },
  { id: "pentanone", spec: { n: 5, bond: null, grp: { type: "one", pos: 2 }, subs: [] }, condensed: "CH₃COCH₂CH₂CH₃" },
  { id: "propanoic", spec: { n: 3, bond: null, grp: { type: "oic", pos: 3 }, subs: [] }, condensed: "CH₃CH₂COOH" },
];
export function FourWays() {
  const { award } = useOrg();
  const [w, setW] = useState(0);
  const [way, setWay] = useState("skeletal");
  const [sel, setSel] = useState(null);
  const [seen, setSeen] = useState({});
  const ex = WAYS[w];
  const nm = nameOf(ex.spec);
  const f = formulaOf(ex.spec);
  const mol = layoutSpec(ex.spec);

  const pickWay = (v) => {
    setWay(v);
    const s = { ...seen, [v]: true };
    setSeen(s);
    if (Object.keys(s).length === 4) award("s3.ways", 10);
  };
  const info = sel != null && mol.atoms[sel] ? (() => {
    const h = hCount(mol, sel);
    return `Carbon at this corner: ${h} hydrogen${h === 1 ? "" : "s"} are hidden here (each carbon makes four bonds in total).`;
  })() : null;

  return (
    <div className="og-lab">
      <div className="og-lab-head"><span className="og-lab-tag">Same molecule</span><h4>Four ways to draw it</h4></div>
      <p className="og-lab-sub">The same compound can be written four ways. Try all four views for each molecule.</p>
      <div className="og-chiprow">
        {WAYS.map((x, i) => <button key={x.id} className={`og-tabchip${i === w ? " on" : ""}`} onClick={() => { setW(i); setSel(null); }}>{nameOf(x.spec).name}</button>)}
      </div>
      <div style={{ marginTop: 14 }}>
        <Seg value={way} onChange={pickWay} items={[{ v: "molecular", l: "1 Molecular" }, { v: "condensed", l: "2 Condensed" }, { v: "carbons", l: "3 With hydrogens" }, { v: "skeletal", l: "4 Skeletal" }]} />
      </div>
      <div className="og-mol-box" style={{ minHeight: 200, marginTop: 14 }}>
        {way === "molecular" && <div className="og-bigformula og-mono">{f.text}</div>}
        {way === "condensed" && <div className="og-bigformula og-mono">{ex.condensed}</div>}
        {way === "carbons" && <MolSvg mol={mol} mode="condensed" maxW={420} label={`${nm.name} with hydrogens`} />}
        {way === "skeletal" && <MolSvg mol={mol} mode="skeletal" maxW={420} selected={sel != null ? [sel] : []} onAtom={setSel} label={`${nm.name} skeleton`} />}
      </div>
      <div className="og-msg info">
        {way === "molecular" && <>Only <b>how many</b> of each atom. It does not show how they are joined. {f.text} fits several isomers.</>}
        {way === "condensed" && <>Atoms are grouped carbon by carbon, so you can see the connections without drawing every bond.</>}
        {way === "carbons" && <>Every carbon is shown with its hydrogens. Count: each carbon has four bonds in total.</>}
        {way === "skeletal" && (info ? <>{info}</> : <>Lines are bonds, corners and ends are carbons, hydrogens on carbon are not drawn. <b>Tap a carbon</b> in the drawing to see its hidden hydrogens.</>)}
      </div>
      <div className="og-nameline">IUPAC name: <b>{nm.name}</b> · formula <span className="og-mono">{f.text}</span></div>
    </div>
  );
}
