import { useState, useCallback } from "react";

// Plays /Videos/<file>. If the file has not been added yet the player errors and a
// friendly placeholder is shown instead, so the page never looks broken.
export function VideoBlock({ title, desc, file }) {
  const [missing, setMissing] = useState(false);
  // Also check on mount: a failed load can set el.error before onError is attached.
  const videoRef = useCallback((el) => { if (el && el.error) setMissing(true); }, []);
  return (
    <div className="pc-video-block">
      <div className="pc-video-tag">🎬 CONCEPT VIDEO</div>
      <h3>{title}</h3>
      <p>{desc}</p>
      <div className="pc-video-wrap">
        {missing ? (
          <div className="pc-video-missing">
            <span className="big">🎬</span>
            <b>Video coming soon</b>
            <span>public/Videos/{file}</span>
          </div>
        ) : (
          <video
            ref={videoRef}
            className="pc-video"
            controls
            playsInline
            preload="metadata"
            src={encodeURI(`/Videos/${file}`)}
            onError={() => setMissing(true)}
          />
        )}
      </div>
    </div>
  );
}

// Shows /images/<folder>/<file>. Until the picture is added, nothing is shown at all.
export function Figure({ file, alt, caption, folder = "hydrogen" }) {
  const [ok, setOk] = useState(true);
  const imgRef = useCallback((el) => { if (el && el.complete && el.naturalWidth === 0) setOk(false); }, []);
  if (!ok) return null;
  return (
    <figure className="hy-figure">
      <img ref={imgRef} src={`/images/${folder}/${file}`} alt={alt} loading="lazy" onError={() => setOk(false)} />
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

export function SectionHead({ num, tag, title }) {
  return (
    <>
      <div className="pc-section-tag"><span className="pc-section-num">{num}</span> {tag}</div>
      <h2>{title}</h2>
    </>
  );
}

export function RevealList({ items }) {
  const [open, setOpen] = useState(() => new Set());
  const toggle = (i) => setOpen((prev) => { const nx = new Set(prev); if (nx.has(i)) nx.delete(i); else nx.add(i); return nx; });
  return (
    <div className="pc-practice-list">
      {items.map((p, i) => (
        <div className="pc-practice-item" key={p.q}>
          <div className="pc-practice-q">
            <span className="pc-pnum">{i + 1}</span>
            <span className="grow">{p.q}</span>
            <button className="pc-show-ans" onClick={() => toggle(i)}>{open.has(i) ? "hide" : "show answer"}</button>
          </div>
          {open.has(i) && <div className="hy-answer">✓ {p.a}</div>}
        </div>
      ))}
    </div>
  );
}

export function SafetyNote({ children }) {
  return (
    <div className="hy-safety">
      <span className="hy-safety-ic">⚠️</span>
      <div><b>Safety first.</b> {children}</div>
    </div>
  );
}

// Pill-shaped toggle used by many of the widgets.
export function Chips({ items, value, onChange, tone }) {
  return (
    <div className="pc-ctl-chips">
      {items.map((it) => (
        <button
          key={it.id}
          className={`pc-chipbtn${tone ? ` ${tone}` : ""}${value === it.id ? " active" : ""}`}
          onClick={() => onChange(it.id)}
        >
          {it.label}
        </button>
      ))}
    </div>
  );
}
