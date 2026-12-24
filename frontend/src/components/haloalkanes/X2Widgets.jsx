import { useState } from "react";
import { Seg } from "../organic/Primitives.jsx";
import { useOrg } from "../organic/ctx.js";
import { Mol, Lab } from "./hxKit.jsx";
import { HAL, chainMol, ringMol, nameHalo, rootOf } from "./hxLogic.js";

/* ============ the naming machine ============ */
const TYPES = [["F", "F"], ["Cl", "Cl"], ["Br", "Br"], ["I", "I"], ["methyl", "CH₃"]];

export function NameMachine() {
  const { award } = useOrg();
  const [n, setN] = useState(4);
  const [type, setType] = useState("Br");
  const [subs, setSubs] = useState([{ pos: 2, t: "Br" }]);
  const [msg, setMsg] = useState("");
  const [made, setMade] = useState([]);
  const res = nameHalo(n, subs);
  const molSubs = {};
  subs.forEach((s) => { (molSubs[s.pos - 1] = molSubs[s.pos - 1] || []).push(s.t === "methyl" ? "CH₃" : s.t); });

  const add = (pos) => {
    if (type === "methyl" && (pos === 1 || pos === n)) { setMsg("A CH₃ on an end carbon just makes the main chain longer, so choose a middle carbon."); return; }
    const used = subs.filter((s) => s.pos === pos).length;
    if (used >= (pos === 1 || pos === n ? 3 : 2)) { setMsg("That carbon has no more hydrogen to replace."); return; }
    if (subs.length >= 4) { setMsg("Four groups is enough for one name. Clear and start again."); return; }
    const next = [...subs, { pos, t: type }];
    setSubs(next); setMsg("");
    const nm = nameHalo(n, next).name;
    const m = made.includes(nm) ? made : [...made, nm];
    setMade(m);
    if (m.length >= 3) award("s2.machine", 15);
  };
  const clear = () => { setSubs([]); setMsg(""); };

  return (
    <Lab tag="Name machine" title="Build a molecule, read its name" sub="Pick a chain, pick a group, then tap a carbon number. Make three different molecules to earn the XP.">
      <Seg value={n} onChange={(v) => { setN(+v); clear(); }} items={[2, 3, 4, 5].map((k) => ({ v: k, l: `${rootOf(k)}ane` }))} />
      <div className="og-row hx-halrow" style={{ marginTop: 14 }}>
        {TYPES.map(([v, l]) => <button key={v} className={`hx-halbtn ${v}${type === v ? " on" : ""}`} onClick={() => { setType(v); setMsg(""); }}><b>{l}</b><small>{v === "methyl" ? "methyl" : HAL[v].prefix}</small></button>)}
      </div>
      <div className="hx-stage"><div className="hx-pop" key={subs.length + "-" + n}><Mol mol={chainMol(n, molSubs)} maxW={520} label={res.name} /></div></div>
      <div className="og-row hx-posrow">
        <span>Add to carbon</span>
        {Array.from({ length: n }, (_, i) => <button key={i} className="hx-pos" onClick={() => add(i + 1)}>{i + 1}</button>)}
        <button className="og-btn ghost small" onClick={() => { if (subs.length) setSubs(subs.slice(0, -1)); }}>Undo</button>
        <button className="og-btn ghost small" onClick={clear}>Clear</button>
      </div>
      <div className="hx-name"><small>IUPAC name</small><b>{res.name}</b>
        {res.flipped && <em>Numbered from the right-hand end, because that gives the lower locants.</em>}
      </div>
      {msg && <div className="og-msg no">{msg}</div>}
    </Lab>
  );
}

/* ============ ortho, meta, para ============ */
const REL = { 2: ["1,2", "ortho (o-)", "neighbouring carbons"], 3: ["1,3", "meta (m-)", "one carbon in between"], 4: ["1,4", "para (p-)", "opposite ends of the ring"] };

export function OrthoMetaPara() {
  const { award } = useOrg();
  const [x, setX] = useState("Cl");
  const [p, setP] = useState(2);
  const [seen, setSeen] = useState({ 2: true });
  const go = (v) => { setP(v); const s = { ...seen, [v]: true }; setSeen(s); if (Object.keys(s).length === 3) award("s2.omp", 10); };
  const [loc, word, where] = REL[p];
  const name = x === "Cl" ? `${loc}-dichlorobenzene` : `${loc}-dibromobenzene`;
  return (
    <Lab tag="Ring names" title="Ortho, meta, para" sub="Move the second halogen round the ring. Visit all three positions.">
      <div className="og-row">
        <Seg value={x} onChange={setX} items={[{ v: "Cl", l: "Chlorine" }, { v: "Br", l: "Bromine" }]} small />
        <Seg value={p} onChange={(v) => go(+v)} items={[{ v: 2, l: "Position 2" }, { v: 3, l: "Position 3" }, { v: 4, l: "Position 4" }]} small />
      </div>
      <div className="hx-stage"><div className="hx-pop" key={`${x}${p}`}><Mol mol={ringMol({ 1: x, [p]: x })} label={name} /></div></div>
      <div className="og-msg ok"><b>{name}</b> is the <b>{word}</b> isomer: {where}.</div>
    </Lab>
  );
}
