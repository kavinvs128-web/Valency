import { useState } from "react";
import { MolSvg } from "./Mol.jsx";
import { MOL, ZOO, GROUPS } from "./mols.js";
import { FlipCard, Seg } from "./Primitives.jsx";
import { useOrg, shuffle } from "./ctx.js";
import { formulaText } from "./chem.js";

/* ============ classification tree walk ============ */
function stepsFor(z) {
  const s = [{ q: "Is the carbon skeleton a closed ring?", yes: !z.open, hint: z.open ? "Follow the carbons: the chain has two free ends, so it is open." : "The carbons close up into a ring." }];
  if (z.open) {
    s.push({ q: "Is there a C=C or C≡C between carbons?", yes: z.unsat, hint: z.unsat ? "Look for the double line." : "Every C–C line is single." });
  } else {
    s.push({ q: "Is the ring made only of carbon atoms?", yes: !z.hetero, hint: z.hetero ? "A different letter (N or O) sits in the ring." : "Every corner of the ring is carbon." });
    if (!z.hetero) s.push({ q: "Does it have a delocalised π-electron system, like benzene?", yes: z.aromatic, hint: z.aromatic ? "Alternating double bonds in a flat six-membered ring share their electrons all around." : "All single bonds: no delocalised π system." });
  }
  return s;
}
function verdict(z) {
  if (z.open) return z.unsat ? ["Open-chain", "Unsaturated"] : ["Open-chain", "Saturated"];
  if (z.hetero) return ["Cyclic", "Heterocyclic"];
  return ["Cyclic", "Homocyclic", z.aromatic ? "Aromatic" : "Alicyclic"];
}
export function ClassifyTree() {
  const { award } = useOrg();
  const [k, setK] = useState(0);
  const [step, setStep] = useState(0);
  const [path, setPath] = useState([]);
  const [oops, setOops] = useState(null);
  const [done, setDone] = useState({});
  const z = ZOO[k];
  const steps = stepsFor(z);
  const fin = step >= steps.length;

  const answer = (yes) => {
    const st = steps[step];
    if (yes !== st.yes) { setOops(st.hint); return; }
    setOops(null);
    setPath([...path, `${st.q.replace(/\?$/, "")}: ${yes ? "yes" : "no"}`]);
    const ns = step + 1;
    setStep(ns);
    if (ns >= steps.length) {
      const d = { ...done, [z.id]: true };
      setDone(d);
      if (Object.keys(d).length === ZOO.length) award("s2.tree", 10);
    }
  };
  const pickMol = (i) => { setK(i); setStep(0); setPath([]); setOops(null); };

  return (
    <div className="og-lab">
      <div className="og-lab-head"><span className="og-lab-tag">Walk the tree</span><h4>Where does this molecule belong?</h4></div>
      <p className="og-lab-sub">Choose a molecule, then answer the questions to walk down the classification tree.</p>
      <div className="og-chiprow">
        {ZOO.map((m, i) => (
          <button key={m.id} className={`og-tabchip${i === k ? " on" : ""}${done[m.id] ? " done" : ""}`} onClick={() => pickMol(i)}>{done[m.id] ? "✓ " : ""}{m.name}</button>
        ))}
      </div>
      <div className="og-grid2" style={{ alignItems: "center", marginTop: 14 }}>
        <div className="og-mol-box" style={{ minHeight: 190 }}><MolSvg mol={MOL[z.mol]} maxW={300} label={z.name} /></div>
        <div>
          {!fin ? (
            <>
              <div className="og-q">{steps[step].q}</div>
              <div className="og-row">
                <button className="og-btn" onClick={() => answer(true)}>Yes</button>
                <button className="og-btn ghost" onClick={() => answer(false)}>No</button>
              </div>
              {oops && <div className="og-msg no">Look again. {oops}</div>}
            </>
          ) : (
            <div className="og-msg ok">
              <b>{z.name} is</b>
              <div className="og-trail">{verdict(z).map((v, i) => <span key={v}>{i > 0 && <i>›</i>}<b>{v}</b></span>)}</div>
              {!z.open && z.hetero && <small style={{ display: "block", marginTop: 6, color: "var(--mut)" }}>It is also aromatic, but the key point is the non-carbon atom in the ring.</small>}
            </div>
          )}
          {path.length > 0 && <ul className="og-pathlist">{path.map((p) => <li key={p}>{p}</li>)}</ul>}
        </div>
      </div>
      <div className="og-msg info">{Object.keys(done).length} of {ZOO.length} molecules classified.</div>
    </div>
  );
}

/* ============ functional-group card collection ============ */
export function GroupDex() {
  const { award } = useOrg();
  const [got, setGot] = useState({});
  const [q, setQ] = useState(() => makeQ({}));
  const [tries, setTries] = useState(0);
  const [msg, setMsg] = useState(null);
  const [mode, setMode] = useState("play");

  function makeQ(have) {
    const left = GROUPS.filter((g) => !have[g.id]);
    if (!left.length) return null;
    const g = left[Math.floor(Math.random() * left.length)];
    const others = shuffle(GROUPS.filter((x) => x.id !== g.id)).slice(0, 3);
    return { g, opts: shuffle([g, ...others]) };
  }
  const choose = (o) => {
    if (o.id === q.g.id) {
      const have = { ...got, [q.g.id]: true };
      setGot(have);
      setMsg({ ok: true, text: `Collected: ${q.g.cls}! ${q.g.clue}` });
      setTries(0);
      if (Object.keys(have).length === GROUPS.length) award("s2.dex", 15);
      setQ(null);
    } else {
      setTries(tries + 1);
      setMsg({ ok: false, text: tries >= 1 ? `Hint: ${q.g.clue}` : "Not that one. Look at which atoms are highlighted." });
    }
  };
  const nextQ = () => { setMsg(null); setQ(makeQ(got)); };
  const count = Object.keys(got).length;

  return (
    <div className="og-lab">
      <div className="og-lab-head"><span className="og-lab-tag">Collect them all</span><h4>Functional-group cards</h4></div>
      <p className="og-lab-sub">Spot the highlighted group to collect its card. There are {GROUPS.length} cards in the collection.</p>
      <div className="og-row" style={{ justifyContent: "space-between" }}>
        <Seg value={mode} onChange={setMode} items={[{ v: "play", l: "Spot the group" }, { v: "dex", l: `My cards (${count}/${GROUPS.length})` }]} />
        <div className="og-bar" style={{ flex: 1, minWidth: 140, margin: 0 }}><div style={{ width: `${(count / GROUPS.length) * 100}%` }} /></div>
      </div>

      {mode === "play" && (
        <div style={{ marginTop: 16 }}>
          {q ? (
            <div className="og-grid2" style={{ alignItems: "center" }}>
              <div className="og-mol-box" style={{ minHeight: 210 }}>
                <MolSvg mol={MOL[q.g.mol]} mode="condensed" hl={q.g.hl} hlColor="var(--amber)" maxW={320} label={MOL[q.g.mol].name} />
              </div>
              <div>
                <div className="og-q">The highlighted atoms form which group?</div>
                <div className="og-opts">
                  {q.opts.map((o) => <button key={o.id} className="og-opt" onClick={() => choose(o)}><span className="og-opt-key">{o.fg.length > 3 ? "•" : o.fg}</span>{o.cls}</button>)}
                </div>
              </div>
            </div>
          ) : count === GROUPS.length ? (
            <div className="og-msg ok"><b>Collection complete!</b> All {GROUPS.length} functional groups are in your deck. Open "My cards" to review them.</div>
          ) : null}
          {msg && (
            <div className={`og-msg ${msg.ok ? "ok" : "no"}`}>
              {msg.text}
              {msg.ok && q === null && count < GROUPS.length && <div style={{ marginTop: 10 }}><button className="og-btn small" onClick={nextQ}>Next card</button></div>}
            </div>
          )}
        </div>
      )}

      {mode === "dex" && (
        <div className="og-dex">
          {GROUPS.map((g) => (
            got[g.id] ? (
              <FlipCard key={g.id} tone="lime"
                front={<><span className="og-dex-fg">{g.fg}</span><b>{g.cls}</b><span className="hint">tap to flip</span></>}
                back={<><b>{g.cls}</b><span>Ending: <b>{g.end}</b></span><span className="og-mono" style={{ fontSize: 17 }}>{g.ex}</span><small>{g.clue}</small></>} />
            ) : (
              <div key={g.id} className="og-dex-locked"><span style={{ fontSize: 39 }}>🔒</span><small>keep playing</small></div>
            )
          ))}
        </div>
      )}
    </div>
  );
}

/* ============ the homologous-series train ============ */
const SERIES = {
  alkane: { label: "Alkanes", gen: "CₙH₂ₙ₊₂", start: 1, f: (k) => ({ C: k, H: 2 * k + 2, O: 0 }),
    names: ["methane", "ethane", "propane", "butane", "pentane", "hexane", "heptane", "octane"], bp: [-162, -89, -42, -1, 36, 69, 98, 126] },
  alkene: { label: "Alkenes", gen: "CₙH₂ₙ", start: 2, f: (k) => ({ C: k, H: 2 * k, O: 0 }),
    names: [null, "ethene", "propene", "but-1-ene", "pent-1-ene", "hex-1-ene", "hept-1-ene", "oct-1-ene"], bp: [null, -104, -48, -6, 30, 63, 94, 121] },
  alkyne: { label: "Alkynes", gen: "CₙH₂ₙ₋₂", start: 2, f: (k) => ({ C: k, H: 2 * k - 2, O: 0 }),
    names: [null, "ethyne", "propyne", "but-1-yne", "pent-1-yne", "hex-1-yne", "hept-1-yne", "oct-1-yne"], bp: [null, -84, -23, 8, 40, 71, 100, 126] },
  alcohol: { label: "Alcohols", gen: "CₙH₂ₙ₊₁OH", start: 1, f: (k) => ({ C: k, H: 2 * k + 2, O: 1 }),
    names: ["methanol", "ethanol", "propan-1-ol", "butan-1-ol", "pentan-1-ol", "hexan-1-ol", "heptan-1-ol", "octan-1-ol"], bp: [65, 78, 97, 118, 138, 157, 176, 195] },
  acid: { label: "Carboxylic acids", gen: "CₙH₂ₙ₊₁COOH", start: 1, f: (k) => ({ C: k, H: 2 * k, O: 2 }),
    names: ["methanoic acid", "ethanoic acid", "propanoic acid", "butanoic acid", "pentanoic acid", "hexanoic acid", "heptanoic acid", "octanoic acid"], bp: [101, 118, 141, 164, 186, 205, 223, 239] },
};
const mass = (f) => 12 * f.C + f.H + 16 * f.O;

export function FamilyTrain() {
  const { award } = useOrg();
  const [key, setKey] = useState("alkane");
  const [len, setLen] = useState(2);             // members shown
  const [opts, setOpts] = useState(null);
  const [oops, setOops] = useState(false);
  const s = SERIES[key];
  const members = Array.from({ length: len }, (_, i) => s.start + i);
  const bpMin = -170, bpMax = 250;

  const change = (v) => { setKey(v); setLen(2); setOpts(null); setOops(false); };
  const ask = () => {
    const nextK = s.start + len;
    const right = s.f(nextK);
    const wrong = [{ ...right, C: right.C + 1 }, { ...right, H: right.H + 1 }];
    setOpts(shuffle([{ f: right, ok: true }, ...wrong.map((f) => ({ f, ok: false }))]));
    setOops(false);
  };
  const pickOpt = (o) => {
    if (!o.ok) { setOops(true); return; }
    const nl = len + 1;
    setLen(nl); setOpts(null); setOops(false);
    if (nl >= 6) award(`s2.train.${key}`, 3);
  };

  return (
    <div className="og-lab">
      <div className="og-lab-head"><span className="og-lab-tag">Build the train</span><h4>Homologous series: every carriage adds one CH₂</h4></div>
      <p className="og-lab-sub">A homologous series is a family with the same functional group and the same general formula. Pick a family and add carriages.</p>
      <Seg value={key} onChange={change} items={Object.entries(SERIES).map(([v, x]) => ({ v, l: x.label }))} small />
      <div className="og-gen">General formula: <b className="og-mono">{s.gen}</b></div>
      <div className="og-train">
        {members.map((k, i) => {
          const f = s.f(k), idx = k - 1;
          return (
            <div key={k} className="og-train-part">
              {i > 0 && <div className="og-couple"><span>+CH₂</span><small>+14 u</small></div>}
              <div className="og-car">
                <div className="og-car-name">{s.names[idx]}</div>
                <div className="og-car-f">{formulaText(f)}</div>
                <div className="og-car-m">M = {mass(f)} u</div>
              </div>
            </div>
          );
        })}
      </div>
      <div className="og-row" style={{ margin: "10px 0" }}>
        {len < 8 && !opts && <button className="og-btn" onClick={ask}>Add the next carriage</button>}
        {len >= 8 && <span className="og-chip lime">Full train!</span>}
      </div>
      {opts && (
        <div className="og-msg info">
          <b>What is the formula of the next member?</b>
          <div className="og-row" style={{ marginTop: 10 }}>
            {opts.map((o) => <button key={formulaText(o.f)} className="og-btn ghost" onClick={() => pickOpt(o)}>{formulaText(o.f)}</button>)}
          </div>
          {oops && <div style={{ marginTop: 8, color: "var(--coral)" }}>Not quite. Each member gains exactly one C and two H (a CH₂ unit).</div>}
        </div>
      )}
      <div className="og-bpbox">
        <div className="og-bptitle">Boiling point (°C, approximate): it changes <b>gradually</b> as the chain grows</div>
        {members.map((k) => {
          const bp = s.bp[k - 1];
          const w = ((bp - bpMin) / (bpMax - bpMin)) * 100;
          return (
            <div key={k} className="og-bprow">
              <span className="n">{s.names[k - 1]}</span>
              <div className="bar"><div style={{ width: `${Math.max(2, w)}%` }} /></div>
              <span className="v">{bp}</span>
            </div>
          );
        })}
      </div>
      <div className="og-compare" style={{ marginTop: 14 }}>
        <div><b>Similar chemical properties:</b> every member has the same functional group, so it reacts the same way.</div>
        <div><b>Gradual physical properties:</b> mass, boiling point and density change steadily with chain length.</div>
      </div>
    </div>
  );
}
