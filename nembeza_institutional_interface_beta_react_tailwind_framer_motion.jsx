// Nembeza — Institutional Interface (ready-to-deploy preview)
// - Home + six pillars
// - Dynamic backgrounds per pillar page
// - Skhumbuzo pills with your new blurbs
// - Cathedral long-scroll page
// - Bottom-right: Contact (home only)
// - Bottom-left: Cathedral pill (home only)

import React, { useState } from "react";
import { HashRouter, Routes, Route, Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

// --------------------------------------------------
// Theme
const COLORS = {
  bgDeep: "#010101",
  bone: "#faf6ef",
  softGold: "#e0c183",
  textDim: "#cabfaa",
};

// Dynamic pillar backgrounds
const PILLAR_BACKGROUNDS = {
  "/framework-science": "radial-gradient(120% 80% at 50% 40%, rgba(40,22,16,0.55), #0b0605 86%)",
  "/eden": "radial-gradient(120% 80% at 50% 40%, rgba(55,18,14,0.50), #080404 88%)",
  "/africelestial-luxe": "radial-gradient(120% 80% at 50% 40%, rgba(45,30,20,0.50), #0a0706 88%)",
  "/healing-mining": "radial-gradient(120% 80% at 50% 40%, rgba(42,14,10,0.52), #0a0504 88%)",
  "/skhumbuzo": "radial-gradient(120% 80% at 50% 40%, rgba(30,18,12,0.50), #060403 88%)",
  "/glossary": "radial-gradient(120% 80% at 50% 40%, rgba(38,18,12,0.48), #070403 88%)",
};

// --------------------------------------------------
// Shell for inner pages
const PageShell = ({ title, subtitle, children }) => {
  const { pathname } = useLocation();
  const background = PILLAR_BACKGROUNDS[pathname] || COLORS.bgDeep;
  return (
    <div className="min-h-screen w-full overflow-x-hidden overflow-y-auto relative" style={{ background }}>
      {/* Center-dimming ink layer to keep text readable */}
      <div className="pointer-events-none absolute inset-0" style={{
        background: "radial-gradient(60% 40% at 50% 38%, rgba(0,0,0,0.35), rgba(0,0,0,0.10) 45%, rgba(0,0,0,0) 70%)",
        zIndex: 0,
      }} />
      <div className="max-w-6xl mx-auto px-6 pt-16 pb-24 relative z-10">
        <Link to="/" className="group">
          <motion.div
            className="font-serif text-xl tracking-widest"
            style={{ color: COLORS.bone, textShadow: "0 0 10px rgba(224,193,131,0.18)" }}
            animate={{ scale: [1, 1.02, 1] }}
            transition={{ duration: 4.5, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
          >
            NEMBEZA
          </motion.div>
        </Link>
        <div className="mt-8 text-center">
          <h1 className="font-serif text-5xl tracking-wide" style={{ color: COLORS.bone }}>{title}</h1>
          <div className="mt-3 text-base" style={{ color: COLORS.textDim }}>{subtitle}</div>
        </div>
        {children}
      </div>
    </div>
  );
};

// --------------------------------------------------
// Home
const PILLARS = [
  { key: "framework-science", label: "Framework Science", desc: "The anatomy of consciousness." },
  { key: "eden", label: "Eden", desc: "The reclamation of divine origin." },
  { key: "africelestial-luxe", label: "AfriCelestial Luxe", desc: "New Money. New Rules." },
  { key: "healing-mining", label: "Healing Mining", desc: "Alchemy for the wounded earth." },
  { key: "skhumbuzo", label: "Skhumbuzo", desc: "Memory as data. Data as redemption." },
  { key: "glossary", label: "The Glossary", desc: "Semantic Sovereignty & Sectoral Creation." },
];

const PillarLink = ({ p }) => (
  <Link to={`/${p.key}`} className="group" aria-label={p.label}>
    <motion.div
      className="rounded-2xl px-4 py-4 border backdrop-blur-[2px]"
      whileHover={{ boxShadow: "0 0 24px rgba(224,193,131,0.28)", y: -2 }}
      transition={{ duration: 0.25 }}
      style={{ borderColor: `${COLORS.softGold}66`, background: "linear-gradient(180deg, rgba(255,255,255,0.03), rgba(255,255,255,0.00))", color: COLORS.bone }}
    >
      <div className="font-serif text-lg tracking-wide">{p.label}</div>
      <div className="text-xs mt-1" style={{ color: COLORS.textDim }}>{p.desc}</div>
    </motion.div>
  </Link>
);

// Subtle oxblood aurora for home (background only, does not affect pills)
const HomeAurora = () => (
  <>
    <motion.div
      className="fixed inset-0 -z-10"
      style={{ background: COLORS.bgDeep }}
      animate={{ opacity: [0.98, 1, 0.98], scale: [1, 1.006, 1] }}
      transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
    />
    <motion.div
      className="fixed inset-0 pointer-events-none -z-10"
      animate={{ backgroundPosition: ["50% 40%", "52% 42%", "50% 40%"], opacity: [0.2, 0.28, 0.2] }}
      transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      style={{
        backgroundImage: "radial-gradient(100% 70% at 50% 40%, rgba(58,11,16,0.28), rgba(58,11,16,0) 70%)",
        backgroundRepeat: "no-repeat",
        backgroundSize: "120% 120%",
      }}
    />
  </>
);

const Home = () => (
  <div className="min-h-screen w-full overflow-x-hidden overflow-y-auto relative" style={{ background: COLORS.bgDeep }}>
    <HomeAurora />
    <div className="max-w-5xl mx-auto px-6 pt-24 pb-8 relative z-10">
      <motion.h1
        className="text-center font-serif text-6xl tracking-[0.12em]"
        animate={{ scale: [1, 1.02, 1], textShadow: ["0 0 8px rgba(224,193,131,0.25)", "0 0 14px rgba(224,193,131,0.32)", "0 0 8px rgba(224,193,131,0.25)"] }}
        transition={{ duration: 6.5, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
        style={{ color: COLORS.bone }}
      >
        NEMBEZA
      </motion.h1>
      <p className="text-center mt-2 text-[13px] tracking-widest uppercase" style={{ color: COLORS.textDim }}>
        Spiritual OS · Ancestral Tech · Culture as Currency
      </p>
      <p className="text-center mt-1 text-[11px] tracking-widest uppercase" style={{ color: COLORS.textDim }}>
        Institutional Consciousness — Beta
      </p>
    </div>
    <div className="max-w-6xl mx-auto px-6 pb-36 relative z-10">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {PILLARS.map((p) => <PillarLink key={p.key} p={p} />)}
      </div>
    </div>
  </div>
);

// --------------------------------------------------
// Pages — content
const FrameworkSciencePage = () => {
  const visible = [
    { name: "The Eric Doctrine (Infrastructure of Mercy)", blurb: "Mercy is infrastructure. Systems heal when forgiveness is engineered, not assumed." },
    { name: "The Fractured Self", blurb: "Integration of the broken psyche: the worker, the survivor, the ancestor." },
    { name: "Compliance as Erasure", blurb: "Obedience as extinction, understanding as liberation." },
    { name: "Framework Economics", blurb: "Wealth as spiritual coherence materialized." },
    { name: "Spiritual Capitalism", blurb: "Profit redefined through reciprocity." },
  ];
  const incubation = [
    { name: "The Framework of Power (incubation)", blurb: "Mapping invisible hierarchies; purifying leadership." },
    { name: "The Inferiority Reflex (incubation)", blurb: "Deprogramming inherited subordination." },
  ];
  return (
    <PageShell title="Framework Science" subtitle="The anatomy of consciousness. Framework Science is Nembeza’s intellectual cortex — translating spirit into structure.">
      <div className="mx-auto mt-10 max-w-3xl">
        <h2 className="font-serif text-2xl md:text-3xl" style={{ color: COLORS.bone }}>Visible Frameworks</h2>
        <div className="flex flex-col items-center space-y-6 mt-6">
          {visible.map((v) => (
            <motion.div key={v.name} className="w-full max-w-2xl text-left rounded-2xl p-6 border" whileHover={{ boxShadow: "0 0 40px rgba(224,193,131,0.45)", scale: 1.01 }} transition={{ duration: 0.35 }} style={{ borderColor: COLORS.softGold, background: "rgba(255,255,255,0.02)", color: COLORS.bone }}>
              <div className="font-serif text-2xl mb-2">{v.name}</div>
              <div className="text-base" style={{ color: COLORS.textDim }}>{v.blurb}</div>
            </motion.div>
          ))}
        </div>
        <h2 className="font-serif text-2xl md:text-3xl mt-10" style={{ color: COLORS.bone }}>In Incubation</h2>
        <div className="flex flex-col items-center space-y-4 mt-8">
          {incubation.map((i) => (
            <div key={i.name} className="w-full max-w-2xl rounded-2xl p-5 border opacity-80" style={{ borderColor: `${COLORS.softGold}55`, color: COLORS.textDim }}>
              <div className="font-serif text-xl mb-1" style={{ color: COLORS.bone }}>{i.name}</div>
              <div className="text-base">{i.blurb}</div>
            </div>
          ))}
        </div>
        <p className="mt-8 text-sm text-center" style={{ color: COLORS.textDim }}>
          A total of <span style={{ color: COLORS.bone }}>32</span> active frameworks.
        </p>
      </div>
    </PageShell>
  );
};

const EdenPage = () => {
  const doctrines = [
    { name: "The Theology of the Uncolonized Soul", blurb: "Decentralizing divinity; reclaiming God from empire." },
    { name: "The Father Wound", blurb: "Healing the fracture between protection and domination." },
    { name: "The Return to Grace", blurb: "Re‑educating power through tenderness and responsibility." },
  ];
  return (
    <PageShell title="Eden" subtitle="Re‑engineering the masculine wound. Eden diagnoses the fracture between creation and creator.">
      <div className="grid md:grid-cols-3 gap-5 mt-10 max-w-5xl mx-auto">
        {doctrines.map((d) => (
          <motion.div key={d.name} className="rounded-2xl p-6 border" whileHover={{ boxShadow: "0 0 26px rgba(224,193,131,0.25)", y: -2 }} style={{ borderColor: `${COLORS.softGold}44`, background: "rgba(255,255,255,0.02)", color: COLORS.bone }}>
            <div className="font-serif text-xl mb-1">{d.name}</div>
            <div className="text-base" style={{ color: COLORS.textDim }}>{d.blurb}</div>
          </motion.div>
        ))}
      </div>
    </PageShell>
  );
};

const AfriCelestialLuxePage = () => {
  const items = [
    { name: "Africelestial Design Language", blurb: "When architecture dresses the soul." },
    { name: "The Tech‑Birkin Philosophy", blurb: "Luxury as data. Wealth as remembrance." },
    { name: "Provincial Bag Concept", blurb: "Cultural cartography in wearable form — each province as silhouette." },
    { name: "The Sovereign Body", blurb: "The body is both temple and territory." },
    { name: "Style as Diplomacy", blurb: "Fashion as treaty. Presence as policy." },
  ];
  return (
    <PageShell title="AfriCelestial Luxe" subtitle="New Money. New Rules. Opulence with ancestral futurism.">
      <div className="grid md:grid-cols-2 gap-5 mt-10 max-w-5xl mx-auto">
        {items.map((t) => (
          <motion.div key={t.name} className="rounded-2xl p-6 border" whileHover={{ boxShadow: "0 0 26px rgba(224,193,131,0.25)", y: -2 }} style={{ borderColor: `${COLORS.softGold}55`, background: "linear-gradient(180deg, rgba(255,255,255,0.03), rgba(255,255,255,0.01))", color: COLORS.bone }}>
            <div className="font-serif text-xl mb-1">{t.name}</div>
            <div className="text-base" style={{ color: COLORS.textDim }}>{t.blurb}</div>
          </motion.div>
        ))}
      </div>
    </PageShell>
  );
};

const HealingMiningPage = () => {
  const items = [
    { name: "Circular Economies of Remorse", blurb: "Reusing industrial scars as soil for innovation." },
    { name: "The Doctrine of Reclamation", blurb: "Turning extraction sites into sanctuaries." },
    { name: "Community Regeneration Economics", blurb: "Communities profit from their own healing." },
    { name: "Geo‑Spiritual Engineering", blurb: "Designing land recovery as collective prayer." },
  ];
  return (
    <PageShell title="Healing Mining" subtitle="Resurrection through industry. From extraction to regeneration.">
      <div className="grid md:grid-cols-2 gap-5 mt-10 max-w-5xl mx-auto">
        {items.map((t) => (
          <motion.div key={t.name} className="rounded-2xl p-6 border" whileHover={{ boxShadow: "0 0 26px rgba(224,193,131,0.28)", y: -2 }} style={{ borderColor: `${COLORS.softGold}55`, background: "linear-gradient(180deg, rgba(255,255,255,0.03), rgba(255,255,255,0.01))", color: COLORS.bone }}>
            <div className="font-serif text-xl mb-1">{t.name}</div>
            <div className="text-base" style={{ color: COLORS.textDim }}>{t.blurb}</div>
          </motion.div>
        ))}
      </div>
    </PageShell>
  );
};

const SkhumbuzoPage = () => {
  const doctrines = [
    { title: "Punyuga Pack", text: "A modular survival and restoration kit distributed through Skhumbuzo. It contains both physical and digital tools for women and communities rebuilding after crisis — from GBV to displacement. Each pack bridges remembrance and re-entry, ensuring dignity is never a luxury." },
    { title: "Ethical AI Protocol", text: "The governance framework that defines how technology must behave in the presence of human pain. It ensures that all data collected through Skhumbuzo remains sovereign — returning ownership and interpretation to the communities it comes from. No extraction. No surveillance. Only reciprocity." },
    { title: "The Kombuzo Mobile Studio", text: "A roving digital sanctuary. The Kombuzo Mobile Studio travels into communities to record oral histories, rituals, and testimonies directly from the source. Every story is stored as living data — transforming memory into an instrument of social design, and truth into a tool for policy." },
  ];
  return (
    <PageShell title="Skhumbuzo" subtitle="Memory as data. Data as redemption. Nembeza’s ethical machine of memory.">
      <div className="grid gap-6 mt-10 max-w-3xl mx-auto">
        {doctrines.map((d) => (
          <motion.div key={d.title} className="rounded-2xl p-6 border" whileHover={{ boxShadow: "0 0 26px rgba(224,193,131,0.25)", y: -2 }} style={{ borderColor: `${COLORS.softGold}55`, color: COLORS.bone, background: "rgba(255,255,255,0.02)" }}>
            <div className="font-serif text-xl mb-2">{d.title}</div>
            <p style={{ color: COLORS.textDim }}>{d.text}</p>
          </motion.div>
        ))}
      </div>
    </PageShell>
  );
};

const GlossaryPage = () => {
  const terms = [
    { name: "Semantic Sovereignty", blurb: "Define yourself or be defined." },
    { name: "Sector Genesis", blurb: "New industries born from old wounds." },
    { name: "Ethical Syntax", blurb: "Language as moral technology." },
    { name: "Archive of Becoming", blurb: "Every word is a world in formation." },
  ];
  return (
    <PageShell title="The Glossary" subtitle="Where language remembers itself.">
      <div className="mt-10 grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
        {terms.map((t) => (
          <motion.div key={t.name} className="p-6 rounded-2xl border font-serif tracking-wide" whileHover={{ textShadow: "0 0 14px rgba(224,193,131,0.28)" }} style={{ borderColor: `${COLORS.softGold}33`, color: COLORS.bone }}>
            <div className="text-xl">{t.name}</div>
            <div className="text-base mt-1" style={{ color: COLORS.textDim }}>{t.blurb}</div>
          </motion.div>
        ))}
      </div>
    </PageShell>
  );
};

// --------------------------------------------------
// Cathedral (long-scroll manifesto)
const CathedralPage = () => (
  <div className="min-h-screen w-full overflow-x-hidden overflow-y-auto relative" style={{ background: COLORS.bgDeep }}>
    {/* readability veil */}
    <div className="pointer-events-none absolute inset-0" style={{
      background: "radial-gradient(60% 40% at 50% 38%, rgba(0,0,0,0.38), rgba(0,0,0,0.12) 45%, rgba(0,0,0,0) 70%)",
      zIndex: 0,
    }} />

    <div className="max-w-6xl mx-auto px-6 pt-10 pb-16 relative z-10">
      <Link to="/" className="group">
        <motion.div className="font-serif text-xl tracking-widest" style={{ color: COLORS.bone, textShadow: "0 0 10px rgba(224,193,131,0.25)" }}>NEMBEZA</motion.div>
      </Link>

      {/* Hero */}
      <motion.h1 className="text-center font-serif text-5xl tracking-[0.12em] mt-6" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2 }} style={{ color: COLORS.bone }}>NEMBEZA</motion.h1>
      <p className="text-center mt-2 text-[13px] tracking-widest uppercase" style={{ color: COLORS.textDim }}>Spiritual OS · Ancestral Tech · Culture as Currency</p>
      <p className="text-center mt-4 text-base max-w-3xl mx-auto" style={{ color: COLORS.textDim }}>
        Nembeza is an institution for remembering. It engineers moral technology, ethical AI, and ancestral economics to restore coherence where empire fractured consciousness. It does not sell products; it transmits paradigms.
      </p>

      {/* Liturgy sections */}
      <section className="mt-12 max-w-4xl mx-auto">
        <h2 className="font-serif text-3xl md:text-4xl tracking-wide text-center" style={{ color: COLORS.bone }}>1. Framework Science</h2>
        <p className="mt-4" style={{ color: COLORS.textDim }}>
          Framework Science is Nembeza’s intellectual cortex — a system of living doctrines translating spirit into structure. It houses 32 public-facing frameworks and an inner library of incubating theorems, each decoding the architecture of power, memory, and morality.
        </p>
        <ul className="mt-6 space-y-3" style={{ color: COLORS.textDim }}>
          <li><strong style={{ color: COLORS.bone }}>The Eric Doctrine</strong> — Mercy as infrastructure; forgiveness as design principle.</li>
          <li><strong style={{ color: COLORS.bone }}>The Fractured Self</strong> — Healing the divided psyche of the colonized mind.</li>
          <li><strong style={{ color: COLORS.bone }}>Compliance as Erasure</strong> — Obedience as extinction, understanding as liberation.</li>
          <li><strong style={{ color: COLORS.bone }}>Framework Economics</strong> — Wealth as spiritual coherence materialized.</li>
          <li><strong style={{ color: COLORS.bone }}>Spiritual Capitalism</strong> — Profit redefined through reciprocity.</li>
          <li className="opacity-80"><em>The Framework of Power (incubation)</em> — Mapping invisible hierarchies; purifying leadership.</li>
          <li className="opacity-80"><em>The Inferiority Reflex (incubation)</em> — Deprogramming inherited subordination.</li>
        </ul>
        <div className="mt-6 text-sm" style={{ color: COLORS.textDim }}>
          <div className="uppercase tracking-widest text-[11px] mb-1" style={{ color: COLORS.bone }}>Licensable Frameworks Notice</div>
          Nembeza maintains <strong style={{ color: COLORS.bone }}>32 frameworks</strong> available for institutional licensing and research partnerships. Additional doctrines remain in incubation under the Nembeza Standard.
        </div>
      </section>

      <section className="mt-14 max-w-4xl mx-auto">
        <h2 className="font-serif text-3xl md:text-4xl tracking-wide text-center" style={{ color: COLORS.bone }}>2. Eden</h2>
        <p className="mt-4" style={{ color: COLORS.textDim }}>
          Eden interprets Genesis and Paradise Lost as sociological texts — diagnosing the fracture between creation and creator. It studies how masculinity’s exile from gentleness birthed capitalism, conquest, and the worship of control.
        </p>
        <ul className="mt-6 space-y-3" style={{ color: COLORS.textDim }}>
          <li><strong style={{ color: COLORS.bone }}>The Theology of the Uncolonized Soul</strong> — Decentralizing divinity; reclaiming God from empire.</li>
          <li><strong style={{ color: COLORS.bone }}>The Father Wound</strong> — Healing the fracture between protection and domination.</li>
          <li><strong style={{ color: COLORS.bone }}>The Return to Grace</strong> — Re‑educating power through tenderness and responsibility.</li>
        </ul>
      </section>

      <section className="mt-14 max-w-4xl mx-auto">
        <h2 className="font-serif text-3xl md:text-4xl tracking-wide text-center" style={{ color: COLORS.bone }}>3. AfriCelestial Luxe</h2>
        <p className="mt-4" style={{ color: COLORS.textDim }}>
          AfriCelestial Luxe fuses Catherine-era opulence with African maximalism and celestial futurism. It designs culture as economic language — couture, fragrance, architecture, and light as heritage technology.
        </p>
        <ul className="mt-6 space-y-3" style={{ color: COLORS.textDim }}>
          <li><strong style={{ color: COLORS.bone }}>The Tech Birkin Concept</strong> — Luxury as intelligent hardware; bags that remember.</li>
          <li><strong style={{ color: COLORS.bone }}>Provincial Bag Collection</strong> — Cultural cartography in form; each province re‑imagined as silhouette.</li>
          <li><strong style={{ color: COLORS.bone }}>The Doctrine of Aesthetic Sovereignty</strong> — Adornment as political literacy.</li>
        </ul>
      </section>

      <section className="mt-14 max-w-4xl mx-auto">
        <h2 className="font-serif text-3xl md:text-4xl tracking-wide text-center" style={{ color: COLORS.bone }}>4. Healing Mining</h2>
        <p className="mt-4" style={{ color: COLORS.textDim }}>
          Healing Mining converts extractive economies into regenerative systems. It transforms pollution, waste, and trauma into resources for renewal — designing new secular sectors around environmental repentance.
        </p>
        <ul className="mt-6 space-y-3" style={{ color: COLORS.textDim }}>
          <li><strong style={{ color: COLORS.bone }}>Circular Economies of Remorse</strong> — Reusing industrial scars as soil for innovation.</li>
          <li><strong style={{ color: COLORS.bone }}>The Doctrine of Reclamation</strong> — Turning extraction sites into sanctuaries.</li>
          <li><strong style={{ color: COLORS.bone }}>Geo‑Spiritual Engineering</strong> — Designing land recovery as collective prayer.</li>
        </ul>
      </section>

      <section className="mt-14 max-w-4xl mx-auto">
        <h2 className="font-serif text-3xl md:text-4xl tracking-wide text-center" style={{ color: COLORS.bone }}>5. Skhumbuzo by Nembeza</h2>
        <p className="mt-4" style={{ color: COLORS.textDim }}>
          Skhumbuzo is Nembeza’s applied technology arm — the ancestral network for data ethics, survival systems, and communal archiving. It converts remembrance into measurable intelligence.
        </p>
        <ul className="mt-6 space-y-3" style={{ color: COLORS.textDim }}>
          <li><strong style={{ color: COLORS.bone }}>Punyuga Packs</strong> — Adaptive care kits restoring dignity to displaced women and children.</li>
          <li><strong style={{ color: COLORS.bone }}>AI Ethical Protocols</strong> — Safeguarding data as spiritual inheritance; coding with conscience.</li>
          <li><strong style={{ color: COLORS.bone }}>The Kombuzo Mobile Studio</strong> — A roving archive and recording vehicle; capturing testimonies, rituals, and oral history directly from the people.</li>
        </ul>
        <div className="mt-8 p-4 rounded-2xl border" style={{ borderColor: `${COLORS.softGold}33`, color: COLORS.textDim }}>
          <div className="uppercase tracking-widest text-[11px] mb-1" style={{ color: COLORS.bone }}>Context | Ethical AI & Data Integrity</div>
          Nembeza treats data as a living being. Its ethical‑AI architecture is built on consent, remembrance, and reciprocity — a network where every byte carries moral weight. We do not extract information; we listen to it.
        </div>
      </section>

      <section className="mt-16 max-w-4xl mx-auto text-center" style={{ color: COLORS.textDim }}>
        <a href="mailto:hello@nembeza.com" className="underline hover:no-underline" style={{ color: COLORS.bone }}>hello@nembeza.com</a>
        <div className="mt-2 text-[11px] uppercase tracking-widest">All inquiries are routed through the Ethical Co‑Creation Desk.</div>
        <div className="mt-8 text-xs">(All frameworks, imagery, and doctrines © The Nembeza Standard. All rights reserved.)</div>
      </section>
    </div>
  </div>
);

// --------------------------------------------------
// Home controls (home only): bottom-left Cathedral, bottom-right Contact
const HomeControls = () => {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  if (pathname !== "/") return null;
  return (
    <>
      {/* Cathedral (left) */}
      <Link to="/cathedral" className="fixed bottom-6 left-6 z-40">
        <motion.button className="px-4 py-2 rounded-full border text-xs tracking-widest uppercase" whileHover={{ boxShadow: "0 0 18px rgba(224,193,131,0.22)" }} style={{ borderColor: `${COLORS.softGold}66`, color: COLORS.bone, background: "rgba(255,255,255,0.02)" }}>
          Cathedral
        </motion.button>
      </Link>

      {/* Contact (right) */}
      <div className="fixed bottom-6 right-6 z-40">
        <motion.button onClick={() => setOpen(!open)} className="px-4 py-2 rounded-full border text-xs tracking-widest uppercase" whileHover={{ boxShadow: "0 0 18px rgba(224,193,131,0.22)" }} style={{ borderColor: `${COLORS.softGold}66`, color: COLORS.bone, background: "rgba(255,255,255,0.02)" }}>
          {open ? "Close" : "Contact"}
        </motion.button>
        <AnimatePresence>
          {open && (
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 12 }} className="mt-3 rounded-2xl p-4 border backdrop-blur-sm" style={{ borderColor: `${COLORS.softGold}44`, background: "rgba(255,255,255,0.03)", color: COLORS.textDim }}>
              <div className="text-[11px] uppercase tracking-widest mb-1" style={{ color: COLORS.bone }}>Ethical Co‑Creation Desk</div>
              <a href="mailto:hello@nembeza.com" className="underline hover:no-underline" style={{ color: COLORS.bone }}>hello@nembeza.com</a>
              <div className="text-[10px] opacity-80 mt-1">All inquiries are routed through the Ethical Co‑Creation Desk.</div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
};

// --------------------------------------------------
// App chrome + routing
const AppChrome = () => (
  <div className="relative">
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/framework-science" element={<FrameworkSciencePage />} />
      <Route path="/eden" element={<EdenPage />} />
      <Route path="/africelestial-luxe" element={<AfriCelestialLuxePage />} />
      <Route path="/healing-mining" element={<HealingMiningPage />} />
      <Route path="/skhumbuzo" element={<SkhumbuzoPage />} />
      <Route path="/glossary" element={<GlossaryPage />} />
      <Route path="/cathedral" element={<CathedralPage />} />
      <Route path="*" element={<Home />} />
    </Routes>
    <HomeControls />
  </div>
);

export default function App() {
  return (
    <HashRouter>
      <AppChrome />
    </HashRouter>
  );
}
