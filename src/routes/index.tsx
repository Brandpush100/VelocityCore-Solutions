import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/")({ component: Home });

const steps = [
  ["01", "Discover", "Our agents scan the market for meaningful commercial signals."],
  ["02", "Verify", "Every signal is checked against reliable, current sources."],
  ["03", "Analyze", "We turn raw activity into clear commercial context."],
  ["04", "Predict", "AI identifies what each business is most likely to need next."],
  ["05", "Deliver", "Receive prioritized, actionable opportunities ready for your team."],
];

const signals = [
  ["↗", "Funding & Investment", "Spot newly funded companies with budget and momentum to spend."],
  ["＋", "Hiring Activity", "See where growing teams are building capability and need new partners."],
  ["⌁", "Business Expansion", "Track new locations, markets, facilities, and operational footprints."],
  ["◫", "Procurement & Tenders", "Find active buying intent before it becomes a crowded opportunity."],
  ["◇", "New Contracts", "Identify commercial wins that create downstream demand for services."],
  ["◎", "Market Entry", "Understand which companies are entering your market and why now."],
];

const industries = ["Professional Services", "Technology", "Sales-Driven Businesses", "Industrial & Logistics", "Manufacturing"];

function Arrow() { return <span aria-hidden="true">→</span>; }

function Home() {
  return (
    <div className="min-h-screen bg-[#f7f8fa] text-[#102238]">
      <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-[#f7f8fa]/95 backdrop-blur">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8" aria-label="Main navigation">
          <Link to="/" className="flex items-center gap-3 font-bold tracking-[0.18em] text-[#102238]"><span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#102238] text-sm text-white">B</span> BOI</Link>
          <div className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex"><Link to="/" className="text-[#102238]">Home</Link><Link to="/report" className="hover:text-[#bd801c]">Sample Report</Link><Link to="/pricing" className="hover:text-[#bd801c]">Pricing</Link></div>
          <Link to="/pricing" className="rounded-md bg-[#bd801c] px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[#a66e14]">Get early access</Link>
        </nav>
      </header>

      <main>
        <section className="relative overflow-hidden bg-[#102238] px-6 py-24 text-white lg:px-8 lg:py-32">
          <div className="absolute -right-40 -top-40 h-[32rem] w-[32rem] rounded-full border border-white/10" /><div className="absolute -right-16 -top-16 h-[24rem] w-[24rem] rounded-full border border-[#d49a3a]/20" />
          <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-[1.1fr_.9fr]">
            <div><p className="mb-6 text-xs font-bold uppercase tracking-[0.25em] text-[#d6a04c]">Commercial intelligence, before the moment</p><h1 className="max-w-3xl text-5xl font-semibold leading-[1.06] tracking-tight sm:text-7xl">Predict where money will move next.</h1><p className="mt-7 max-w-xl text-lg leading-8 text-slate-300">AI-powered commercial intelligence that identifies high-value business opportunities before your competitors find them.</p><div className="mt-10 flex flex-wrap gap-4"><Link to="/report" className="rounded-md bg-[#d49a3a] px-6 py-3.5 font-semibold text-[#102238] hover:bg-[#e4b45f]">See Sample Intelligence <Arrow /></Link><Link to="/pricing" className="rounded-md border border-white/30 px-6 py-3.5 font-semibold text-white hover:border-white">View plans</Link></div><p className="mt-8 text-sm text-slate-400">Built for teams that win by moving first.</p></div>
            <div className="rounded-xl border border-white/15 bg-white/[.06] p-6 shadow-2xl backdrop-blur-sm"><div className="flex items-center justify-between border-b border-white/10 pb-5"><span className="text-sm font-medium text-slate-300">Live opportunity brief</span><span className="rounded-full bg-emerald-400/15 px-3 py-1 text-xs font-semibold text-emerald-300">● Updated today</span></div><div className="py-7"><p className="text-sm text-slate-400">Company showing strong buying momentum</p><h2 className="mt-2 text-2xl font-semibold">Northstar Systems</h2><p className="mt-1 text-sm text-slate-400">Technology · Cape Town</p><div className="mt-7 flex items-end justify-between"><div><p className="text-xs uppercase tracking-wider text-slate-400">Commercial Momentum Score™</p><p className="mt-1 text-6xl font-semibold text-[#e4b45f]">92<span className="text-2xl text-slate-400">/100</span></p></div><div className="h-16 w-16 rounded-full border-[6px] border-[#d49a3a] border-r-white/10 border-b-white/10" /></div></div><div className="grid grid-cols-2 gap-3 border-t border-white/10 pt-5 text-sm"><div><p className="text-slate-400">Signal</p><p className="mt-1 font-medium">Expansion + hiring</p></div><div><p className="text-slate-400">Likely need</p><p className="mt-1 font-medium">RevOps partner</p></div></div></div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8"><div className="grid gap-14 lg:grid-cols-2"><div><p className="eyebrow">The old way is expensive</p><h2 className="section-title">Stop chasing signals that already happened.</h2><p className="mt-5 max-w-lg text-slate-600">Most teams are forced to build pipeline from fragmented data, stale lists, and educated guesses. By the time a lead appears in a database, the best window may have passed.</p><ul className="mt-8 space-y-4 text-slate-600">{["Cold outreach with low response rates", "Generic databases with no buying context", "Outdated contacts and incomplete information", "Guesswork about who needs what, and when"].map(x => <li key={x} className="flex gap-3"><span className="text-slate-400">×</span>{x}</li>)}</ul></div><div className="rounded-xl bg-white p-8 shadow-sm ring-1 ring-slate-200 lg:p-10"><p className="eyebrow">A better commercial advantage</p><h2 className="text-3xl font-semibold tracking-tight">BOI shows you where demand is forming.</h2><p className="mt-5 text-slate-600">Our AI workforce connects the dots across business activity, then translates those signals into opportunities your team can act on.</p><ul className="mt-8 space-y-4">{["AI discovers meaningful market signals", "Information is verified before it reaches you", "Needs are predicted from commercial context", "Opportunities are scored by likely momentum", "Actionable intelligence arrives in your workflow"].map(x => <li key={x} className="flex gap-3 font-medium"><span className="text-[#bd801c]">✓</span>{x}</li>)}</ul></div></div></section>

        <section className="bg-white px-6 py-24 lg:px-8"><div className="mx-auto max-w-7xl"><p className="eyebrow">From signal to opportunity</p><h2 className="section-title">How BOI works</h2><div className="mt-14 grid gap-8 md:grid-cols-5">{steps.map(([num, title, text]) => <div key={title} className="relative"><span className="text-sm font-bold text-[#bd801c]">{num}</span><h3 className="mt-4 text-xl font-semibold">{title}</h3><p className="mt-3 text-sm leading-6 text-slate-500">{text}</p></div>)}</div></div></section>

        <section className="bg-[#eef1f4] px-6 py-24 lg:px-8"><div className="mx-auto max-w-7xl"><p className="eyebrow">Always-on market awareness</p><h2 className="section-title">Signals we monitor</h2><div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{signals.map(([icon, title, text]) => <div key={title} className="rounded-lg bg-white p-7 ring-1 ring-slate-200"><span className="text-2xl text-[#bd801c]">{icon}</span><h3 className="mt-5 font-semibold">{title}</h3><p className="mt-3 text-sm leading-6 text-slate-500">{text}</p></div>)}</div></div></section>

        <section className="bg-[#102238] px-6 py-24 text-white lg:px-8"><div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[.8fr_1.2fr]"><div><p className="eyebrow text-[#d6a04c]">One score. Clear priorities.</p><h2 className="section-title text-white">Know which opportunities deserve attention first.</h2><p className="mt-5 leading-7 text-slate-300">The Commercial Momentum Score™ is our proprietary 0–100 measure of how likely a company is to become a valuable opportunity soon.</p></div><div className="rounded-xl border border-white/10 bg-white/[.06] p-8"><div className="flex flex-wrap items-center gap-8"><div><p className="text-xs uppercase tracking-widest text-slate-400">Momentum score</p><p className="mt-2 text-7xl font-semibold text-[#e4b45f]">92<span className="text-2xl text-slate-400">/100</span></p></div><div className="h-28 w-28 rounded-full border-[10px] border-[#d49a3a] border-r-white/10 border-b-white/10" /></div><div className="mt-8 grid grid-cols-2 gap-5 border-t border-white/10 pt-7 text-sm">{["Growth indicators", "Market conditions", "Timing", "Signal strength"].map((x, i) => <div key={x}><span className="text-[#d49a3a]">0{i + 1}</span><p className="mt-1 font-medium">{x}</p></div>)}</div></div></div></section>

        <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8"><div className="grid gap-14 lg:grid-cols-[.8fr_1.2fr]"><div><p className="eyebrow">Built for commercial teams</p><h2 className="section-title">Intelligence that fits your market.</h2><p className="mt-5 text-slate-600">Whether you sell expertise, software, equipment, or operational capability, BOI helps you find the companies with a reason to buy.</p></div><div className="grid gap-3 sm:grid-cols-2">{industries.map((x, i) => <div key={x} className="flex items-center gap-4 rounded-lg border border-slate-200 bg-white p-5 font-semibold"><span className="text-sm text-[#bd801c]">0{i + 1}</span>{x}</div>)}</div></div></section>

        <section className="bg-white px-6 py-24 lg:px-8"><div className="mx-auto max-w-7xl"><div className="flex flex-wrap items-end justify-between gap-5"><div><p className="eyebrow">Early-access feedback</p><h2 className="section-title">Built for teams that want an edge.</h2></div><p className="max-w-sm text-sm text-slate-500">These conversations shape the intelligence we are building with our first customers.</p></div><div className="mt-12 grid gap-5 md:grid-cols-3">{[["“Finally, a way to understand why a prospect is in market — not just that they exist.”", "Maya Dlamini", "Director, Growth consultancy"], ["“The context behind an opportunity is what makes this useful to a sales team.”", "James Whitfield", "Managing Partner, B2B services"], ["“BOI turns scattered business news into a shortlist we can actually work.”", "Priya Naidoo", "Commercial Lead, technology" ]].map(([quote, name, role]) => <figure key={name} className="rounded-lg border border-slate-200 p-7"><blockquote className="text-lg leading-8 text-[#102238]">{quote}</blockquote><figcaption className="mt-7 text-sm"><strong className="block">{name}</strong><span className="text-slate-500">{role}</span></figcaption></figure>)}</div></div></section>

        <section className="bg-[#d49a3a] px-6 py-20 lg:px-8"><div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 md:flex-row md:items-center"><div><h2 className="text-4xl font-semibold tracking-tight text-[#102238]">Start discovering opportunities today.</h2><p className="mt-3 text-[#344252]">Get closer to the next commercial moment.</p></div><Link to="/pricing" className="rounded-md bg-[#102238] px-6 py-3.5 font-semibold text-white hover:bg-[#1d3650]">View plans <Arrow /></Link></div></section>
      </main>

      <footer className="bg-[#0b1929] px-6 py-12 text-slate-400 lg:px-8"><div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 md:flex-row"><div><Link to="/" className="font-bold tracking-[0.18em] text-white">BOI</Link><p className="mt-4 max-w-xs text-sm leading-6">Business Opportunity Intelligence.<br />Predict where money will move next.</p></div><div className="flex gap-8 text-sm"><Link to="/" className="hover:text-white">Home</Link><Link to="/report" className="hover:text-white">Sample Report</Link><Link to="/pricing" className="hover:text-white">Pricing</Link></div><div className="text-sm md:text-right"><p className="text-slate-300">Payments accepted</p><p className="mt-2">EFT · Wise · PayPal</p><p className="mt-7 text-xs">© 2026 BOI. All rights reserved.</p></div></div></footer>
    </div>
  );
}
