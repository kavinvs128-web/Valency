import { useState } from "react";
import { useOrg, shuffle } from "../organic/ctx.js";

/* ====================================================================
   Quick: a reusable multiple-choice practice round.
   items: [{ q, big?, visual?, options: [..], a: index, why }]
   Options are shuffled for each question, so the right answer moves.
   ==================================================================== */
export function Quick({ tag = "Practice", title, sub, items, awardKey, need, xp = 10, mono = false }) {
  const { award } = useOrg();
  const build = () => shuffle(items).map((it) => ({ ...it, opts: shuffle(it.options.map((o, k) => ({ o, k }))) }));
  const [order, setOrder] = useState(build);
  const [i, setI] = useState(0);
  const [pick, setPick] = useState(null);
  const [score, setScore] = useState(0);
  const fin = i >= order.length;
  const c = order[i];

  const choose = (k) => {
    if (pick !== null) return;
    setPick(k);
    if (k === c.a) {
      const s = score + 1;
      setScore(s);
      if (awardKey && s >= (need ?? order.length)) award(awardKey, xp);
    }
  };
  const again = () => { setOrder(build()); setI(0); setPick(null); setScore(0); };

  return (
    <div className="og-lab">
      <div className="og-lab-head"><span className="og-lab-tag">{tag}</span><h4>{title}</h4></div>
      {sub && <p className="og-lab-sub">{sub} <b>Score: {score}</b> / {order.length}</p>}
      {fin ? (
        <div className={`og-msg ${score >= (need ?? order.length) ? "ok" : "info"}`}>
          <b>{score >= (need ?? order.length) ? "Round complete." : "Round finished."}</b> You got {score} of {order.length}.
          {need && score < need && ` Get ${need} right to earn the XP.`}
          <div style={{ marginTop: 10 }}><button className="og-btn small" onClick={again}>Play again</button></div>
        </div>
      ) : (
        <>
          <div className="hc-qcount">Question {i + 1} of {order.length}</div>
          {c.visual && <div className="hc-visual">{c.visual()}</div>}
          {c.big && <div className={`hc-big${mono ? " og-mono" : ""}`}>{c.big}</div>}
          <p className="hc-q">{c.q}</p>
          <div className="hc-opts">
            {c.opts.map(({ o, k }) => (
              <button key={k} disabled={pick !== null} onClick={() => choose(k)}
                className={`hc-opt${pick !== null ? (k === c.a ? " right" : k === pick ? " wrong" : " dim") : ""}`}>{o}</button>
            ))}
          </div>
          {pick !== null && (
            <div className={`og-msg ${pick === c.a ? "ok" : "no"}`}>
              <b>{pick === c.a ? "Correct." : "Not quite."}</b> {c.why}
              <div style={{ marginTop: 10 }}><button className="og-btn small" onClick={() => { setI(i + 1); setPick(null); }}>{i + 1 >= order.length ? "See result" : "Next"}</button></div>
            </div>
          )}
        </>
      )}
    </div>
  );
}

/* a back / next bar with dots for step players */
export function StepBar({ i, n, set, labels }) {
  return (
    <div className="hc-stepbar">
      <button className="og-btn ghost small" disabled={i === 0} onClick={() => set(i - 1)}>Back</button>
      <div className="hc-dots">
        {Array.from({ length: n }, (_, k) => (
          <button key={k} aria-label={labels ? labels[k] : `Step ${k + 1}`} className={`hc-dot${k === i ? " cur" : k < i ? " seen" : ""}`} onClick={() => set(k)} />
        ))}
      </div>
      <button className="og-btn small" disabled={i === n - 1} onClick={() => set(i + 1)}>Next</button>
    </div>
  );
}

/* the carbon chain drawn as circles, with numbers, a methyl branch and highlighted multiple bond */
export function ChainDraw({ n, orders, branches = [], numbers = null, mark = true }) {
  const dx = 70, x0 = 50, y = 84;
  const w = x0 * 2 + dx * (n - 1);
  const num = (i) => (numbers === "right" ? n - i : i + 1);
  return (
    <svg className="hc-chain" viewBox={`0 0 ${w} 150`} role="img" aria-label="carbon chain">
      {orders.map((o, k) => {
        const xa = x0 + dx * k + 18, xb = x0 + dx * (k + 1) - 18;
        const off = o === 1 ? [0] : o === 2 ? [-4, 4] : [-6, 0, 6];
        return off.map((d) => <line key={`${k}${d}`} x1={xa} y1={y + d} x2={xb} y2={y + d} className={`hc-cb${o > 1 && mark ? " multi" : ""}`} />);
      })}
      {branches.map((p) => (
        <g key={p}>
          <line x1={x0 + dx * (p - 1)} y1={y - 18} x2={x0 + dx * (p - 1)} y2={y - 42} className="hc-cb" />
          <circle cx={x0 + dx * (p - 1)} cy={y - 56} r="15" className="hc-cc branch" />
          <text x={x0 + dx * (p - 1)} y={y - 51} textAnchor="middle" className="hc-ct small">CH₃</text>
        </g>
      ))}
      {Array.from({ length: n }, (_, i) => (
        <g key={i}>
          <circle cx={x0 + dx * i} cy={y} r="18" className="hc-cc" />
          <text x={x0 + dx * i} y={y + 6} textAnchor="middle" className="hc-ct">C</text>
          {numbers && <text x={x0 + dx * i} y={y + 48} textAnchor="middle" className="hc-num">{num(i)}</text>}
        </g>
      ))}
    </svg>
  );
}

export function Eq({ children, big }) {
  return <div className={`hc-eq${big ? " big" : ""}`}>{children}</div>;
}
