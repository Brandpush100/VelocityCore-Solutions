import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/report")({ component: Report });

const opportunities = [
  {
    company: "Meridian CyberSec",
    location: "Singapore",
    score: 88,
    signal: "$15M Series B announced; hiring 40 engineers across cloud security and product",
    needs: ["Cloud infrastructure", "Developer tools", "Office space"],
    confidence: "High",
    action: "Open a technical partnership conversation while the new funding is being deployed.",
  },
  {
    company: "GreenBuild Construction",
    location: "Dubai, UAE",
    score: 82,
    signal: "$50M airport terminal contract awarded, with mobilisation beginning this quarter",
    needs: ["Heavy equipment", "Construction materials", "Skilled labour"],
    confidence: "High",
    action: "Approach procurement and project operations leads with mobilisation-ready capability.",
  },
  {
    company: "Nordic HealthTech",
    location: "Stockholm, Sweden",
    score: 76,
    signal: "Entering the UK and Germany; new commercial team hiring sales and market-access roles",
    needs: ["Regulatory consulting", "Localisation", "Recruitment"],
    confidence: "Medium",
    action: "Lead with market-entry expertise and an understanding of healthcare compliance.",
  },
  {
    company: "Pacific Trade Logistics",
    location: "Sydney, Australia",
    score: 71,
    signal: "Tender issued for 200 vehicles to support a regional distribution expansion",
    needs: ["Vehicle suppliers", "Telematics", "Commercial insurance"],
    confidence: "Medium",
    action: "Monitor the tender window and connect with fleet and sourcing decision-makers.",
  },
  {
    company: "DataVault Systems",
    location: "Toronto, Canada",
    score: 68,
    signal: "Second data centre planned; 25 operations staff being recruited ahead of build-out",
    needs: ["Data-centre hardware", "Cooling systems", "Physical security"],
    confidence: "Medium",
    action: "Share a practical infrastructure proposal before vendor shortlisting begins.",
  },
];

const scoreBreakdown = [
  ["Growth Indicators", 37, 40],
  ["Market Conditions", 22, 25],
  ["Signal Timing", 20, 20],
  ["Business Potential", 15, 15],
] as const;

function ScoreBadge({ score, large = false }: { score: number; large?: boolean }) {
  return (
    <div className={`shrink-0 rounded-xl border border-[#d49a3a]/40 bg-[#fff8e8] text-center ${large ? "px-5 py-4" : "px-3 py-2"}`}>
      <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#9a6815]">Momentum</p>
      <p className={`${large ? "text-5xl" : "text-2xl"} font-bold leading-none text-[#a66e14]`}>{score}<span className={`${large ? "text-xl" : "text-sm"} font-medium text-[#bd801c]`}>/100</span></p>
    </div>
  );
}

function Report() {
  const today = new Intl.DateTimeFormat("en-ZA", { day: "numeric", month: "long", year: "numeric" }).format(new Date());
  return (
    <div className="min-h-screen bg-[#f7f8fa] text-[#102238]">
      <header className="border-b border-slate-200/80 bg-[#f7f8fa] px-6 lg:px-8">
        <nav className="mx-auto flex max-w-7xl items-center justify-between py-4" aria-label="Main navigation">
          <Link to="/" className="flex items-center gap-3 font-bold tracking-[0.18em]"><span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#102238] text-sm text-white">B</span> BOI</Link>
          <div className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex"><Link to="/">Home</Link><Link to="/report" className="font-semibold text-[#102238]">Sample Report</Link><Link to="/pricing">Pricing</Link></div>
          <Link to="/pricing" className="rounded-md bg-[#bd801c] px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[#a66e14]">Get early access</Link>
        </nav>
      </header>

      <main>
        <section className="bg-[#102238] px-6 py-16 text-white lg:px-8 lg:py-24">
          <div className="mx-auto max-w-7xl"><p className="text-xs font-bold uppercase tracking-[0.25em] text-[#d6a04c]">Sample report · Daily briefing</p><h1 className="mt-5 max-w-3xl text-5xl font-semibold leading-tight tracking-tight sm:text-6xl">Sample Intelligence Report</h1><p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">This is what your daily intelligence briefing looks like. Real companies, real signals, scored and analyzed.</p></div>
        </section>

        <section className="border-b border-slate-200 bg-white px-6 lg:px-8" aria-label="Report metadata">
          <div className="mx-auto grid max-w-7xl gap-4 py-5 text-sm sm:grid-cols-3"><div><span className="block text-xs font-bold uppercase tracking-wider text-slate-400">Report date</span><strong className="mt-1 block">{today}</strong></div><div><span className="block text-xs font-bold uppercase tracking-wider text-slate-400">Coverage</span><strong className="mt-1 block">Global coverage</strong></div><div><span className="block text-xs font-bold uppercase tracking-wider text-slate-400">Market pulse</span><strong className="mt-1 block text-[#a66e14]">27 opportunities detected today</strong></div></div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-14 lg:px-8 lg:py-20">
          <div className="mb-6 flex items-end justify-between gap-4"><div><p className="eyebrow">01 · Featured opportunity</p><h2 className="section-title">Highest commercial momentum</h2></div><span className="hidden rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700 sm:block">Verified signal</span></div>
          <article className="overflow-hidden rounded-2xl border border-[#d49a3a]/40 bg-white shadow-lg shadow-slate-200/60">
            <div className="border-b border-slate-100 bg-[#fffaf0] px-6 py-7 sm:px-9"><div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-start"><div><p className="text-sm font-medium text-[#a66e14]">Expansion · Hiring · Capital deployment</p><h3 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">Apex Logistics Group</h3><p className="mt-2 text-slate-500">Johannesburg, South Africa</p></div><ScoreBadge score={94} large /></div><div className="mt-7 rounded-lg border border-[#ead8ae] bg-white px-4 py-4 text-sm leading-6 text-slate-700"><strong className="mr-2 text-[#102238]">Signal detected:</strong> Announced R200M expansion into 3 new African markets + hiring 150 logistics staff</div></div>
            <div className="grid gap-8 px-6 py-7 sm:px-9 lg:grid-cols-[1.15fr_.85fr]"><div><h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Predicted needs</h4><div className="mt-4 flex flex-wrap gap-2">{["Logistics technology", "Fleet management software", "Warehouse automation", "Recruitment services"].map((need) => <span key={need} className="rounded-full bg-[#eef1f4] px-3 py-2 text-sm font-medium text-[#344252]">{need}</span>)}</div><div className="mt-8"><h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Recommended action</h4><p className="mt-2 font-medium leading-7 text-[#102238]">Contact within 7 days — multiple expansion signals indicate urgent procurement needs</p></div></div><div className="rounded-xl bg-[#102238] p-6 text-white"><div className="flex items-center justify-between"><h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Confidence</h4><span className="rounded-full bg-emerald-400/15 px-3 py-1 text-sm font-semibold text-emerald-300">High</span></div><p className="mt-5 text-sm leading-6 text-slate-300">Capital, geographic expansion, and hiring signals reinforce one another, making this a high-conviction commercial moment.</p></div></div>
          </article>

          <div className="mt-16"><p className="eyebrow">02 · Opportunity feed</p><div className="mt-3 flex flex-wrap items-end justify-between gap-4"><h2 className="text-4xl font-semibold tracking-tight">More opportunities worth acting on</h2><p className="text-sm text-slate-500">Select a card to see the recommended play.</p></div><div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {opportunities.map((opportunity) => <details key={opportunity.company} className="group rounded-xl border border-slate-200 bg-white shadow-sm transition hover:border-[#d49a3a]/60 hover:shadow-md"><summary className="cursor-pointer list-none p-6 [&::-webkit-details-marker]:hidden"><div className="flex items-start justify-between gap-4"><div><h3 className="text-xl font-semibold">{opportunity.company}</h3><p className="mt-1 text-sm text-slate-500">{opportunity.location}</p></div><ScoreBadge score={opportunity.score} /></div><p className="mt-5 text-sm leading-6 text-slate-600">{opportunity.signal}</p><div className="mt-5"><p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Predicted needs</p><div className="mt-2 flex flex-wrap gap-1.5">{opportunity.needs.map((need) => <span key={need} className="rounded bg-[#eef1f4] px-2 py-1 text-xs text-slate-600">{need}</span>)}</div></div><p className="mt-5 text-xs font-semibold text-[#a66e14] group-open:hidden">View intelligence →</p></summary><div className="border-t border-slate-100 px-6 pb-6 pt-4 text-sm"><div className="flex justify-between"><span className="text-slate-500">Confidence</span><strong>{opportunity.confidence}</strong></div><p className="mt-3 leading-6 text-slate-600">{opportunity.action}</p></div></details>)}
          </div></div>
        </section>

        <section className="bg-[#102238] px-6 py-16 text-white lg:px-8 lg:py-20"><div className="mx-auto max-w-7xl"><p className="text-xs font-bold uppercase tracking-[0.22em] text-[#d6a04c]">03 · Score methodology</p><div className="mt-3 grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:items-center"><div><h2 className="text-4xl font-semibold tracking-tight sm:text-5xl">Why Apex scored 94/100</h2><p className="mt-5 leading-7 text-slate-300">The Commercial Momentum Score™ combines the strength, timing, and commercial value of verified signals into one clear priority.</p></div><div className="rounded-xl border border-white/10 bg-white/[.06] p-6 sm:p-8"><div className="mb-7 flex items-end justify-between"><span className="text-sm text-slate-400">Commercial Momentum Score™</span><strong className="text-5xl text-[#e4b45f]">94<span className="text-xl text-slate-400">/100</span></strong></div><div className="space-y-5">{scoreBreakdown.map(([label, value, max]) => <div key={label}><div className="mb-2 flex justify-between text-sm"><span className="font-medium">{label}</span><span className="text-[#e4b45f]">{value}/{max}</span></div><div className="h-2 overflow-hidden rounded-full bg-white/10"><div className="h-full rounded-full bg-[#d49a3a]" style={{ width: `${(value / max) * 100}%` }} /></div></div>)}</div></div></div></div></section>

        <section className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-20"><p className="eyebrow">04 · How to use your briefing</p><h2 className="section-title">From intelligence to action</h2><div className="mt-12 grid gap-8 md:grid-cols-3">{[["01", "Review daily", "Start with the newest verified signals and understand why each company is in motion."], ["02", "Prioritize by Score", "Use Commercial Momentum Score™ to focus your team's time where buying intent is strongest."], ["03", "Act on timeline", "Follow the recommended action and reach out while the commercial window is open."]].map(([num, title, text]) => <div key={num} className="border-t-2 border-[#d49a3a] pt-5"><span className="text-sm font-bold text-[#bd801c]">{num}</span><h3 className="mt-3 text-xl font-semibold">{title}</h3><p className="mt-3 leading-7 text-slate-500">{text}</p></div>)}</div></section>

        <section className="bg-[#d49a3a] px-6 py-16 lg:px-8"><div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 md:flex-row md:items-center"><div><p className="text-xs font-bold uppercase tracking-[0.2em] text-[#5b4012]">05 · Your next advantage</p><h2 className="mt-3 text-4xl font-semibold tracking-tight text-[#102238]">Get this intelligence for your business</h2><p className="mt-3 text-[#344252]">Stop waiting for opportunities to become obvious.</p></div><Link to="/pricing" className="rounded-md bg-[#102238] px-6 py-3.5 font-semibold text-white shadow-sm hover:bg-[#1d3650]">View plans →</Link></div></section>
      </main>
      <footer className="bg-[#0b1929] px-6 py-10 text-slate-400 lg:px-8"><div className="mx-auto flex max-w-7xl flex-col justify-between gap-5 text-sm md:flex-row"><Link to="/" className="font-bold tracking-[0.18em] text-white">BOI</Link><p>Business Opportunity Intelligence · Predict where money will move next.</p><div className="flex gap-5"><Link to="/">Home</Link><Link to="/pricing">Pricing</Link></div></div></footer>
    </div>
  );
}
