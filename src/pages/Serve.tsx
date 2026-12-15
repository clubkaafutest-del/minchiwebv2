import { Link } from 'react-router-dom';
import { ArrowRight, Building2, BriefcaseBusiness, Globe2, Layers3, Rocket, Store, Users } from 'lucide-react';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import Seo from '../components/Seo';
import { ConnectionVisual } from '../components/HQProductVisuals';
import { baseSchemas, breadcrumbSchema, webPageSchema } from '../lib/seo';

const audiences = [
  { name: 'Entrepreneurs & freelancers', body: 'Keep the information behind your work together while you focus on serving customers and moving the business forward.', icon: Users },
  { name: 'Startups', body: 'Build a clear information foundation early, without adding a heavy system before the business needs one.', icon: Rocket },
  { name: 'Small businesses', body: 'Bring documents, accounts and day-to-day context into a calmer place for owners and teams.', icon: Store },
  { name: 'Growing companies', body: 'Create a shared picture as responsibilities, locations and information sources begin to multiply.', icon: Building2 },
  { name: 'Multi-location businesses', body: 'Keep the view connected across locations while letting each team work in the way the business requires.', icon: Layers3 },
  { name: 'Large enterprises', body: 'Explore a headquarters approach for complex information environments, supported by available integrations and agreed capabilities.', icon: BriefcaseBusiness },
];

export default function Serve() {
  return (
    <>
      <Seo title="Who Is MinchiHQ For? | Every Business, Everywhere" description="MinchiHQ is designed for entrepreneurs, startups, small businesses, growing companies, multi-location businesses and larger organizations." path="/serve" structuredData={[...baseSchemas(), webPageSchema('Who Is MinchiHQ For? | Every Business, Everywhere', '/serve', 'MinchiHQ supports businesses of different sizes, industries and levels of complexity.'), breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Who We Serve', path: '/serve' }])]} />
      <PageHero eyebrow="Who MinchiHQ is for" title={<>Every business. <span className="gradient-brand-text">Everywhere.</span></>} subtitle="From an individual entrepreneur to a larger organization, every business needs a clearer way to understand its information." cta={{ label: 'Talk About Your Business', to: '/contact' }}>
        <Reveal delay={4}><div className="mt-0 max-w-none"><ConnectionVisual className="rounded-3xl bg-white/70 p-5 shadow-[0_25px_70px_-35px_rgba(21,22,42,.3)] sm:p-8" /></div></Reveal>
      </PageHero>

      <section className="py-24 lg:py-32"><div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10"><div className="max-w-2xl"><Reveal><span className="text-xs font-bold uppercase tracking-[.2em] text-[#ff5c1a]">A headquarters that meets you where you are</span></Reveal><Reveal delay={1}><h2 className="mt-5 font-display text-4xl font-bold leading-[1.04] tracking-tightest text-[#15162a] sm:text-5xl">Start with what your business needs now.</h2></Reveal><Reveal delay={2}><p className="mt-5 text-lg leading-relaxed text-[#4a5079]">MinchiHQ is not limited to one industry, one size or one way of working. Begin with the core experience, then explore optional capabilities as your business changes.</p></Reveal></div><div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{audiences.map((audience, index) => <Reveal key={audience.name} delay={((index % 3) + 1) as 1 | 2 | 3}><div className="group h-full rounded-3xl border border-[#e8eaf0] bg-white p-7 transition-all hover:-translate-y-1 hover:border-[#ffcb01] hover:shadow-[0_20px_50px_-22px_rgba(21,22,42,.2)]"><div className="flex items-center justify-between"><span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#f4f5f8] text-[#4a5079] transition-colors group-hover:bg-[#15162a] group-hover:text-white"><audience.icon className="h-5 w-5" /></span><span className="font-display text-sm font-bold gradient-brand-text">0{index + 1}</span></div><h3 className="mt-8 font-display text-xl font-bold text-[#15162a]">{audience.name}</h3><p className="mt-3 text-sm leading-relaxed text-[#6b7299]">{audience.body}</p></div></Reveal>)}</div></div></section>

      <section className="bg-[#f4f5f8] py-24 lg:py-32"><div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:px-10"><div><Reveal><span className="text-xs font-bold uppercase tracking-[.2em] text-[#6b7299]">What stays the same</span></Reveal><Reveal delay={1}><h2 className="mt-5 font-display text-4xl font-bold tracking-tightest text-[#15162a] sm:text-5xl">The first step is still simple.</h2></Reveal><Reveal delay={2}><p className="mt-5 text-lg leading-relaxed text-[#4a5079]">Whatever the size of your business, the core journey remains familiar: capture information, let Minchi help understand it, keep it organized and ask useful questions when you need clarity.</p></Reveal></div><Reveal delay={2}><div className="rounded-3xl bg-[#15162a] p-7 text-white sm:p-9"><div className="space-y-5">{['Capture business documents and information','Understand what is inside them','Build a clearer business picture','Grow into optional capabilities when needed'].map((item, index) => <div key={item} className="flex items-center gap-4 border-b border-white/10 pb-5 last:border-0 last:pb-0"><span className="font-display text-sm font-bold text-[#ffcb01]">0{index + 1}</span><span className="text-sm font-semibold text-white/85">{item}</span></div>)}</div></div></Reveal></div></section>

      <section className="py-24 lg:py-32"><div className="mx-auto max-w-4xl px-5 text-center sm:px-8 lg:px-10"><Reveal><Globe2 className="mx-auto h-7 w-7 text-[#ff5c1a]" /></Reveal><Reveal delay={1}><h2 className="mt-5 font-display text-4xl font-bold tracking-tightest text-[#15162a] sm:text-5xl">Not restricted to one region or one sector.</h2></Reveal><Reveal delay={2}><p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-[#4a5079]">MinchiHQ is designed as a globally relevant business headquarters. Actual availability, integrations and services depend on the supported capabilities and requirements of each business.</p></Reveal><Reveal delay={3}><Link to="/contact" className="group mt-9 inline-flex items-center gap-2 rounded-full bg-[#15162a] px-6 py-4 text-sm font-bold text-white hover:gap-3">Talk to MinchiHQ<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Link></Reveal></div></section>
    </>
  );
}
