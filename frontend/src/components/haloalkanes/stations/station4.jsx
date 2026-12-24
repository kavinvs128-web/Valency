import { Tip, OrgFigure } from "../../organic/Primitives.jsx";
import { Quick } from "../../hydrocarbons/hcKit.jsx";
import { ReagentBench, HydrocarbonRoute, ExchangeLab } from "../X4Widgets.jsx";

const ITEMS = [
  { big: "R–OH → R–Cl + SO₂ + HCl", a: 0, why: "Thionyl chloride gives only gaseous by-products." },
  { big: "R–Cl → R–I + NaCl", a: 1, why: "Sodium iodide in acetone: the Finkelstein reaction." },
  { big: "R–Cl → R–F + AgCl", a: 2, why: "A metal fluoride such as AgF: the Swarts reaction." },
  { big: "3 R–OH → 3 R–Cl + H₃PO₃", a: 3, why: "Phosphorus trichloride converts three alcohol molecules." },
  { big: "CH₃CH₂OH → CH₃CH₂Cl + SO₂ + HCl", a: 0, why: "SO₂ and HCl escape: the reagent is SOCl₂." },
  { big: "CH₃Br → CH₃F + AgBr", a: 2, why: "Fluorides are made by exchange with a metal fluoride such as AgF." },
].map((x) => ({ ...x, q: "Which reagent does this job?", options: ["SOCl₂", "NaI in acetone", "AgF", "PCl₃"] }));

export const station4 = {
  id: "s4", n: 4, emoji: "⚗️", color: "var(--teal)",
  title: "Making Haloalkanes",
  hook: "From alcohols, hydrocarbons and other halides",
  blurb: "Three families of routes, with the two exchange reactions.",
  scenes: [
    {
      id: "s4a", kind: "story", title: "Three roads in",
      body: () => (
        <>
          <p>There are three main ways to make a haloalkane in this unit.</p>
          <div className="og-grid3" style={{ margin: "18px 0" }}>
            <div className="og-card"><h3 style={{ marginBottom: 8 }}>🍶 From alcohols</h3><p>Replace –OH with a halogen using HX, SOCl₂ or PCl₃.</p></div>
            <div className="og-card"><h3 style={{ marginBottom: 8 }}>🔥 From hydrocarbons</h3><p>Radical substitution of alkanes, or addition to alkenes.</p></div>
            <div className="og-card"><h3 style={{ marginBottom: 8 }}>🔁 By exchange</h3><p>Swap one halogen for another: Finkelstein and Swarts.</p></div>
          </div>
          <OrgFigure dir="haloalkanes" file="hx-preparation.webp" alt="Ways to prepare haloalkanes" caption="Routes to haloalkanes from alcohols, alkanes, alkenes and other halides" />
        </>
      ),
    },
    {
      id: "s4b", kind: "lab", title: "Reagent bench",
      body: () => (
        <>
          <p>Alcohols are the usual starting point. Compare the three reagents.</p>
          <ReagentBench />
        </>
      ),
    },
    {
      id: "s4c", kind: "lab", title: "From alkanes and alkenes",
      body: () => (
        <>
          <p>You met these reactions in the hydrocarbons unit. Here they are used to make halides.</p>
          <HydrocarbonRoute />
        </>
      ),
    },
    {
      id: "s4d", kind: "lab", title: "Halogen exchange",
      body: () => (
        <>
          <p>Iodides and fluorides are awkward to make directly, so chemists swap them in.</p>
          <ExchangeLab />
          <Tip mood="think">Memory hook: <b>F</b>inkelstein <b>i</b>s for <b>i</b>odides. <b>S</b>warts is for fluorides.</Tip>
        </>
      ),
    },
    {
      id: "s4e", kind: "lab", title: "Pick the reagent",
      body: () => (
        <>
          <p>Read the reaction and choose the reagent that does it.</p>
          <Quick tag="Reagents" title="Which bottle?" sub="Five right answers earn the XP." items={ITEMS} awardKey="s4.reagents" need={5} mono />
        </>
      ),
    },
  ],
  checks: [
    { q: "The best reagent for a pure chloroalkane from an alcohol is often", options: ["NaCl solution", "SOCl₂", "water", "KMnO₄"], correct: 1, explain: "Both by-products, SO₂ and HCl, are gases and leave the flask." },
    { q: "The Finkelstein reaction uses", options: ["NaOH in water", "H₂ with nickel", "NaI in acetone", "AgF"], correct: 2, explain: "R–Cl + NaI → R–I + NaCl, in acetone." },
    { q: "Ethene and bromine give", options: ["1,2-dibromoethane", "1,1-dibromoethane", "bromoethane", "bromoethene"], correct: 0, explain: "Bromine adds across the double bond, one Br to each carbon." },
  ],
};
