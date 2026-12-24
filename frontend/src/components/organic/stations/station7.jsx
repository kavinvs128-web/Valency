import { Tip, Callout, OrgFigure } from "../Primitives.jsx";
import { OrganicStreet, MemorySheet, ShortAnswers, SelfCheck } from "../S7Widgets.jsx";

const TRAPS = [
  ["Counting from the wrong end", "Always give the main group the lowest number, then the multiple bond, then side groups."],
  ["Drawing the same molecule twice", "A bent or rotated drawing is not a new isomer. Compare connectivity."],
  ["Chloro after methyl", "Prefixes are alphabetical: chloro comes before methyl."],
  ["Cis–trans without two different groups", "Each C=C carbon needs two different groups."],
  ["12/22 for carbon", "It is 12/44, because the molar mass of CO₂ is 44."],
  ["Using Kjeldahl on nitro compounds", "It does not work for nitro or azo compounds. Use Dumas."],
  ["Adding AgNO₃ without boiling with HNO₃", "Boil with dilute nitric acid first to remove CN⁻ and S²⁻."],
  ["Rf above 1", "Rf is spot distance divided by front distance, so it is always less than 1."],
];

export const station7 = {
  id: "s7", n: 7, emoji: "🌍", color: "var(--lime)",
  title: "Organic Everywhere",
  hook: "See it in daily life, pick up the exam toolkit, check your own progress",
  blurb: "Medicines, fuels, plastics and food. Then the traps, the formulae and your checklist.",
  scenes: [
    {
      id: "s7a", kind: "story", title: "Walk down organic street",
      body: () => (
        <>
          <p>Organic chemistry is not just a chapter. It is what your medicines, your fuels, your clothes and your food are made of. Take a walk and spot the groups you have learned.</p>
          <OrganicStreet />
          <Tip>Medicines, plastics, dyes, soaps and fuels all come from carbon chemistry. The groups you learned in station 2 are the reason each one behaves the way it does.</Tip>
        </>
      ),
    },
    {
      id: "s7b", kind: "story", title: "The exam toolkit",
      body: () => (
        <>
          <MemorySheet />
          <OrgFigure file="or-memory-sheet.webp" alt="Memory sheet" caption="The one-page memory sheet" />
          <h4 style={{ margin: "22px 0 10px" }}>Eight traps to avoid</h4>
          <div className="og-grid2">
            {TRAPS.map(([t, d]) => <Callout key={t} tone="coral" title={t}>{d}</Callout>)}
          </div>
        </>
      ),
    },
    {
      id: "s7c", kind: "lab", title: "Short-answer practice",
      body: () => (<><ShortAnswers /><Callout tone="lime" title="How to revise"><b>One station a day.</b> Replay the games, then close the page and write the model answers from memory.</Callout></>),
    },
    {
      id: "s7d", kind: "story", title: "How do you feel about organic now?",
      body: () => (
        <>
          <SelfCheck />
          <Tip mood="wow">If you can tick most of these, you are ready for the Boss Quiz. Anything left unticked is a station you can replay from the mission map.</Tip>
        </>
      ),
    },
  ],
  checks: [
    { q: "Which group makes vinegar sour?", options: ["–OH", "–CHO", "–COOH", "C=C"], correct: 2, explain: "Vinegar contains ethanoic acid, a carboxylic acid with the –COOH group." },
    { q: "Ethene, released by ripening fruit, belongs to the", options: ["Alkanes", "Alkenes", "Alkynes", "Alcohols"], correct: 1, explain: "Ethene, CH₂=CH₂, contains a C=C double bond, so it is an alkene." },
    { q: "Which formula gives the percentage of hydrogen in a combustion experiment?", options: ["(2/18) × (m H₂O / m) × 100", "(12/44) × (m CO₂ / m) × 100", "(2/44) × (m H₂O / m) × 100", "(18/2) × (m H₂O / m) × 100"], correct: 0, explain: "Water is 2 g of hydrogen in every 18 g, so %H = (2/18) × (mass of water / mass of sample) × 100." },
  ],
};
