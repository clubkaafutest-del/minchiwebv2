import { Link } from 'react-router-dom';
import { ArrowRight, Check, Code2, Link2, Network, ShieldCheck, Workflow } from 'lucide-react';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import Seo from '../components/Seo';
import { ConnectionVisual } from '../components/HQProductVisuals';
import { baseSchemas, breadcrumbSchema, webPageSchema } from '../lib/seo';

const areas = [
  { title: 'MinchiHQ API concept', body: 'A way for supported systems and services to exchange business information with the headquarters.', icon: Code2 },
  { title: 'Banking and financial connectivity', body: 'Connect financial information where an institution, country, permission and supported connection allow it.', icon: Network },
  { title: 'External applications', body: 'Keep the systems your team already uses and explore supported ways to bring useful context together.', icon: Link2 },
  { title: 'Technology partnerships', body: 'Discuss a connection, integration or partner opportunity with the Minchi team.', icon: Workflow },
];

export default function APIs() {
  return (
    <>
      <Seo title="Minchi APIs & Integrations | Open and Connected" description="Explore the MinchiHQ approach to supported software, banking, financial and external system connectivity." path="/apis" structuredData={[...baseSchemas(), webPageSchema('Minchi APIs & Integrations | Open and Connected', '/apis', 'MinchiHQ is designed to connect with supported business systems, financial services and external applications.'), breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Minchi APIs & Integrations', path: '/apis' }])]} />
      <PageHero eyebrow="Minchi APIs & Integrations" title={<>Keep the tools you love. Connect the bigger picture.</>} subtitle="MinchiHQ is designed to work with your existing business environment through supported integrations, APIs and partnerships." cta={{ label: 'Discuss an Integration', to: '/contact' }}>
        <Reveal delay={4}><div className="mt-0 max-w-none"><ConnectionVisual className="rounded-3xl bg-white/70 p-6 shadow-[0_25px_70px_-35px_rgba(21,22,42,.3)] sm:p-10" /></div></Reveal>
      </PageHero>

      <section className="py-24 lg:py-32"><div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10"><div className="max-w-2xl"><Reveal><span className="text-xs font-bold uppercase tracking-[.2em] text-[#ff5c1a]">An open approach</span></Reveal><Reveal delay={1}><h2 className="mt-5 font-display text-4xl font-bold tracking-tightest text-[#15162a] sm:text-5xl">Your headquarters should fit the business you already have.</h2></Reveal><Reveal delay={2}><p className="mt-5 text-lg leading-relaxed text-[#4a5079]">Businesses rarely start with one system. MinchiHQ is intended to sit alongside the tools, services and processes that already matter, connecting supported information without claiming universal compatibility.</p></Reveal></div><div className="mt-14 grid gap-5 md:grid-cols-2">{areas.map((area, index) => <Reveal key={area.title} delay={((index % 2) + 1) as 1 | 2}><div className="rounded-3xl border border-[#e8eaf0] bg-white p-8 transition-all hover:-translate-y-1 hover:shadow-[0_20px_50px_-22px_rgba(21,22,42,.2)]"><span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#fff0e8] text-[#ff5c1a]"><area.icon className="h-5 w-5" /></span><h3 className="mt-7 font-display text-xl font-bold text-[#15162a]">{area.title}</h3><p className="mt-3 text-sm leading-relaxed text-[#6b7299]">{area.body}</p></div></Reveal>)}</div></div></section>

      <section className="bg-[#15162a] py-24 text-white lg:py-32"><div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[.8fr_1.2fr] lg:px-10"><div><Reveal><span className="text-xs font-bold uppercase tracking-[.2em] text-[#ffcb01]">Available connections depend on context</span></Reveal><Reveal delay={1}><h2 className="mt-5 font-display text-4xl font-bold tracking-tightest sm:text-5xl">Useful connections, handled carefully.</h2></Reveal><Reveal delay={2}><p className="mt-6 max-w-xl text-lg leading-relaxed text-white/65">Availability can depend on the financial institution, country, permissions, partnership and technical support available at the time. We will help clarify what is possible for your business.</p></Reveal></div><Reveal delay={2}><div className="rounded-3xl border border-white/10 bg-white/5 p-7"><div className="space-y-4">{['Supported financial institutions and services','Existing software and external applications','Permissions, privacy and access requirements','A clear discussion before any connection is promised'].map((item) => <div key={item} className="flex items-start gap-3 border-b border-white/10 pb-4 last:border-0 last:pb-0"><span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#ff5c1a]"><Check className="h-3 w-3" /></span><span className="text-sm text-white/80">{item}</span></div>)}</div><div className="mt-7 flex items-center gap-2 text-xs text-white/45"><ShieldCheck className="h-4 w-4 text-[#ffcb01]" /> No universal compatibility claims.</div></div></Reveal></div></section>

      <section className="py-24 lg:py-32"><div className="mx-auto max-w-3xl px-5 text-center sm:px-8 lg:px-10"><Reveal><h2 className="font-display text-4xl font-bold tracking-tightest text-[#15162a] sm:text-5xl">Have a system you want to connect?</h2></Reveal><Reveal delay={1}><p className="mt-6 text-lg leading-relaxed text-[#4a5079]">Tell us what you use, what information matters and what outcome you want. If a developer portal or public documentation is not yet available for your use case, the Minchi team can discuss the next step directly.</p></Reveal><Reveal delay={2}><Link to="/contact" className="group mt-9 inline-flex items-center gap-2 rounded-full bg-[#15162a] px-6 py-4 text-sm font-bold text-white hover:gap-3">Talk about an integration<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Link></Reveal></div></section>
    </>
  );
}
