import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  BrainCircuit,
  BriefcaseBusiness,
  Check,
  ChevronDown,
  CloudUpload,
  Cpu,
  FileCheck2,
  FileText,
  FolderOpen,
  Network,
  ScanLine,
  Sparkles,
  Smartphone,
  Tablet,
  Users,
  WalletCards,
} from 'lucide-react';
import Reveal from '../components/Reveal';
import Seo from '../components/Seo';
import {
  AIChatVisual,
  CaptureFlowVisual,
  ConnectionVisual,
  DashboardMockup,
  DeviceStackVisual,
  FeatureMockup,
  type FeatureKind,
} from '../components/HQProductVisuals';
import { baseSchemas, breadcrumbSchema, webPageSchema } from '../lib/seo';

const documentTypes = [
  { label: 'Invoices & receipts', icon: FileText },
  { label: 'Bank statements', icon: WalletCards },
  { label: 'Contracts & agreements', icon: FileCheck2 },
  { label: 'Employee documents', icon: Users },
  { label: 'Licences & compliance', icon: Check },
  { label: 'Operational records', icon: FolderOpen },
];

const steps = [
  { number: '01', title: 'Capture', body: 'Take a photo or upload a business document from wherever it arrives.', icon: ScanLine },
  { number: '02', title: 'Understand', body: 'Minchi AI identifies the useful information inside it.', icon: BrainCircuit },
  { number: '03', title: 'Organize', body: 'Your information becomes an accessible, searchable business record.', icon: FolderOpen },
  { number: '04', title: 'Know your business', body: 'Explore insights or ask Minchi AI a question in plain language.', icon: BarChart3 },
];

const extensions = [
  { title: 'Minchi Business', body: 'Advanced business management and coordination.', to: '/business', icon: BriefcaseBusiness, points: ['Coordinate teams and workflows', 'Manage operations in one place', 'Built on your headquarters records'] },
  { title: 'Minchi Apps', body: 'Specialized applications for daily operations.', to: '/apps', icon: Network, points: ['Purpose-built tools for daily work', 'Work alongside the core headquarters', 'Activate only what you use'] },
  { title: 'Minchi Operate', body: 'Human operational support and execution.', to: '/operate', icon: Users, points: ['Document processing support', 'Record maintenance and verification', 'Agreed, visible workflows'] },
  { title: 'Minchi Pro', body: 'Professional expertise and services.', to: '/pro', icon: Sparkles, points: ['Expert guidance on request', 'Support for specific projects', 'Complements your own team'] },
  { title: 'Minchi IoT', body: 'Connected devices and physical infrastructure.', to: '/iot', icon: Cpu, points: ['Connect physical operations', 'Bring device signals into view', 'Optional, set up when ready'] },
  { title: 'Minchi APIs', body: 'Connect supported software and business systems.', to: '/apis', icon: CloudUpload, points: ['Banking and accounting connections', 'Keep the tools you already use', 'Availability depends on support'] },
];

const faqs = [
  ['What is MinchiHQ?', 'MinchiHQ is a virtual, intelligent headquarters for business information. Capture documents, organize what matters, explore insights and ask questions about your business in one place.'],
  ['Is MinchiHQ an accounting application?', 'No. Accounting can be part of the picture, but MinchiHQ is broader: it brings together the documents, records and context behind your business so you can understand what is happening.'],
  ['What types of documents can I upload?', 'You can capture or upload supported business documents such as invoices, receipts, bank statements, contracts, employee documents, licences and operational records.'],
  ['Do I need to manually enter everything?', 'The aim is to reduce manual entry. Minchi AI can help identify and extract useful information, while some records may still need confirmation or human review.'],
  ['Do I need to choose a category first?', 'No. Start with the document. Minchi is designed to help understand and organize the information without making you choose the right module first.'],
  ['Can I ask questions about my business?', 'Yes. Minchi AI is designed to answer questions about available business information, summarize performance and help you explore trends.'],
  ['Can I use MinchiHQ on my phone, tablet and computer?', 'MinchiHQ is designed to be accessible across mobile, tablet and desktop experiences so you can capture information on the go and explore it wherever you work.'],
  ['Do I need Minchi Business or Minchi Apps?', 'No. MinchiHQ is the starting point. Optional capabilities can be activated later when your business needs more structure, applications or support.'],
  ['What is Outcome-as-a-Service?', 'It is Minchi’s philosophy of combining technology, AI, automation, optional operational support and professional expertise around useful business outcomes.'],
  ['Can I connect existing software or a bank?', 'Availability depends on supported APIs, financial institutions, countries, permissions and partnerships. MinchiHQ is designed to work with an existing business environment where supported.'],
];

const featureKinds: { kind: FeatureKind; label: string; body: string }[] = [
  { kind: 'home', label: 'Home', body: 'A calm overview of activity, important information and recent updates.' },
  { kind: 'records', label: 'Records', body: 'A business information library for documents, dates, categories and status.' },
  { kind: 'accounts', label: 'Accounts', body: 'A simple view of the financial accounts connected to your business.' },
  { kind: 'insights', label: 'Insights', body: 'Performance trends and AI-assisted observations that help you see what matters.' },
];

export default function Home() {
  const [activeFeature, setActiveFeature] = useState<FeatureKind>('home');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <>
      <Seo
        title="MinchiHQ | The Neo Headquarters of Every Business"
        description="MinchiHQ is a virtual, intelligent headquarters that helps businesses capture information, understand their business, explore insights and ask Minchi AI questions."
        path="/"
        structuredData={[...baseSchemas(), webPageSchema('MinchiHQ | The Neo Headquarters of Every Business', '/', 'Capture business information, understand what is happening and ask Minchi AI questions from one intelligent headquarters.'), breadcrumbSchema([{ name: 'Home', path: '/' }])]} 
      />

      <section className="relative overflow-hidden bg-[#fbfcfe] pt-32 pb-20 lg:pt-44 lg:pb-28">
        <div className="absolute inset-0 grid-bg opacity-60" aria-hidden="true" />
        <div className="absolute -right-28 top-24 h-80 w-80 rounded-full bg-[#ffcb01]/10 blur-3xl" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[.8fr_1.2fr] lg:px-10">
          <div className="max-w-xl">
            <Reveal><span className="inline-flex items-center gap-2 rounded-full border border-[#e8eaf0] bg-white px-4 py-2 text-[11px] font-bold uppercase tracking-[.18em] text-[#6b7299]"><span className="h-1.5 w-1.5 rounded-full bg-[#ff5c1a]" /> The neo headquarters of every business</span></Reveal>
            <Reveal delay={1}><h1 className="mt-7 font-display text-5xl font-bold leading-[.98] tracking-tightest text-[#15162a] sm:text-6xl lg:text-7xl">Your business.<br /><span className="gradient-brand-text">One intelligent headquarters.</span></h1></Reveal>
            <Reveal delay={2}><p className="mt-7 max-w-lg text-lg leading-relaxed text-[#4a5079] sm:text-xl">Capture any business document or information. Minchi understands it, organizes it and helps you understand what is happening in your business.</p></Reveal>
            <Reveal delay={3}><div className="mt-9 flex flex-col gap-3 sm:flex-row"><Link to="/contact" className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#15162a] px-6 py-4 text-sm font-semibold text-white transition-all hover:bg-[#2e3454] hover:gap-3">Get started<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Link><Link to="/how-it-works" className="group inline-flex items-center justify-center gap-2 rounded-full border border-[#dfe2e8] bg-white px-6 py-4 text-sm font-semibold text-[#15162a] transition-all hover:border-[#bfc4d2] hover:gap-3">See how it works<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Link></div></Reveal>
            <Reveal delay={4}><div className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-[#6b7299]"><span className="inline-flex items-center gap-2"><Check className="h-3.5 w-3.5 text-[#ff5c1a]" /> Upload first, organize automatically</span><span className="inline-flex items-center gap-2"><Check className="h-3.5 w-3.5 text-[#ff5c1a]" /> AI-assisted, human-aware</span></div></Reveal>
          </div>
          <Reveal delay={2}><DashboardMockup /></Reveal>
        </div>
      </section>

      <section className="border-y border-[#e8eaf0] bg-white py-8"><div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 sm:flex-row sm:px-8 lg:px-10"><p className="text-center text-xs font-bold uppercase tracking-[.18em] text-[#9ba1ba] sm:text-left">Capture. Understand. Know your business.</p><p className="text-sm font-semibold text-[#15162a]">Business. <span className="gradient-brand-text">Refreshed.</span></p></div></section>

      <section className="relative py-24 lg:py-32"><div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10"><div className="grid items-center gap-12 lg:grid-cols-[.8fr_1.2fr]"><div className="max-w-xl"><Reveal><span className="text-xs font-bold uppercase tracking-[.2em] text-[#ff5c1a]">The simple idea</span></Reveal><Reveal delay={1}><h2 className="mt-5 font-display text-4xl font-bold leading-[1.04] tracking-tightest text-[#15162a] sm:text-5xl">Your business information comes in. <span className="gradient-brand-text">Minchi takes it from there.</span></h2></Reveal><Reveal delay={2}><p className="mt-6 text-lg leading-relaxed text-[#4a5079]">Invoices, receipts, statements, contracts and other documents come from everywhere. Simply capture or upload them. You do not need to understand the internal organization before you begin.</p></Reveal></div><Reveal delay={2}><CaptureFlowVisual /></Reveal></div></div></section>

      <section className="bg-[#f4f5f8] py-24 lg:py-32"><div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10"><div className="max-w-2xl"><Reveal><span className="text-xs font-bold uppercase tracking-[.2em] text-[#6b7299]">What can you capture?</span></Reveal><Reveal delay={1}><h2 className="mt-5 font-display text-4xl font-bold leading-[1.04] tracking-tightest text-[#15162a] sm:text-5xl">One place for everything behind your business.</h2></Reveal><Reveal delay={2}><p className="mt-5 text-lg leading-relaxed text-[#4a5079]">Your business information is more than transactions. Bring the documents and context together without turning your headquarters into another complicated software catalogue.</p></Reveal></div><div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{documentTypes.map((item, i) => <Reveal key={item.label} delay={((i % 3) + 1) as 1 | 2 | 3}><div className="group flex items-center gap-4 rounded-2xl border border-[#e8eaf0] bg-white p-5 transition-all hover:-translate-y-1 hover:border-[#ffcb01] hover:shadow-[0_18px_45px_-24px_rgba(21,22,42,.3)]"><span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#fff0e8] text-[#ff5c1a] transition-colors group-hover:bg-[#15162a] group-hover:text-white"><item.icon className="h-5 w-5" /></span><span className="text-sm font-semibold text-[#2e3454]">{item.label}</span></div></Reveal>)}</div></div></section>

      <section className="py-24 lg:py-32"><div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10"><div className="grid gap-12 lg:grid-cols-[.75fr_1.25fr]"><div className="max-w-xl"><Reveal><span className="text-xs font-bold uppercase tracking-[.2em] text-[#ff5c1a]">How MinchiHQ works</span></Reveal><Reveal delay={1}><h2 className="mt-5 font-display text-4xl font-bold leading-[1.04] tracking-tightest text-[#15162a] sm:text-5xl">From a simple upload to a clearer business.</h2></Reveal><Reveal delay={2}><p className="mt-6 text-lg leading-relaxed text-[#4a5079]">The experience is deliberately simple on the surface. The intelligence underneath helps turn scattered business information into something useful.</p></Reveal><Reveal delay={3}><Link to="/how-it-works" className="group mt-8 inline-flex items-center gap-2 text-sm font-bold text-[#15162a] hover:gap-3">See the full journey<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Link></Reveal></div><div className="grid gap-4 sm:grid-cols-2">{steps.map((step, i) => <Reveal key={step.number} delay={((i % 2) + 1) as 1 | 2}><div className="rounded-2xl border border-[#e8eaf0] bg-white p-6 transition-all hover:-translate-y-1 hover:shadow-[0_18px_45px_-24px_rgba(21,22,42,.25)]"><div className="flex items-center justify-between"><span className="font-display text-sm font-bold gradient-brand-text">{step.number}</span><step.icon className="h-5 w-5 text-[#ff5c1a]" /></div><h3 className="mt-8 font-display text-xl font-bold text-[#15162a]">{step.title}</h3><p className="mt-3 text-sm leading-relaxed text-[#6b7299]">{step.body}</p></div></Reveal>)}</div></div></div></section>

      <section className="bg-[#fbfcfe] py-24 lg:py-32"><div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10"><div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end"><div className="max-w-2xl"><Reveal><span className="text-xs font-bold uppercase tracking-[.2em] text-[#6b7299]">Explore your headquarters</span></Reveal><Reveal delay={1}><h2 className="mt-5 font-display text-4xl font-bold leading-[1.04] tracking-tightest text-[#15162a] sm:text-5xl">Everything you need to understand your business.</h2></Reveal></div><Reveal delay={2}><p className="max-w-sm text-sm leading-relaxed text-[#6b7299]">A simple workspace to access your information, see what is happening and get answers when you need them.</p></Reveal></div><div className="mt-12 grid gap-8 lg:grid-cols-[.75fr_1.25fr] lg:items-center"><div className="grid grid-cols-2 gap-2 rounded-2xl border border-[#e8eaf0] bg-white p-2">{featureKinds.map((feature) => <button key={feature.kind} type="button" onClick={() => setActiveFeature(feature.kind)} className={`rounded-xl px-4 py-4 text-left transition-all ${activeFeature === feature.kind ? 'bg-[#15162a] text-white shadow-lg' : 'text-[#4a5079] hover:bg-[#f4f5f8]'}`}><span className="block text-sm font-bold">{feature.label}</span><span className={`mt-1 block text-[11px] leading-relaxed ${activeFeature === feature.kind ? 'text-white/65' : 'text-[#9ba1ba]'}`}>{feature.body}</span></button>)}</div><FeatureMockup kind={activeFeature} /></div></div></section>

      <section className="py-24 lg:py-32"><div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_.9fr] lg:px-10"><Reveal><AIChatVisual /></Reveal><div className="max-w-xl"><Reveal><span className="text-xs font-bold uppercase tracking-[.2em] text-[#ff5c1a]">Minchi AI</span></Reveal><Reveal delay={1}><h2 className="mt-5 font-display text-4xl font-bold leading-[1.04] tracking-tightest text-[#15162a] sm:text-5xl">Ask your business. Get answers.</h2></Reveal><Reveal delay={2}><p className="mt-6 text-lg leading-relaxed text-[#4a5079]">Meet Minchi AI, your intelligent business assistant. Explore records, understand trends and get clear explanations without navigating complicated reports every time.</p></Reveal><Reveal delay={3}><div className="mt-7 flex flex-wrap gap-2">{['How much did I spend last month?','Show me the latest invoices.','Summarize my performance.'].map((question) => <span key={question} className="rounded-full border border-[#e8eaf0] bg-white px-3.5 py-2 text-xs font-medium text-[#4a5079]">{question}</span>)}</div></Reveal><Reveal delay={4}><Link to="/ai" className="group mt-8 inline-flex items-center gap-2 text-sm font-bold text-[#15162a] hover:gap-3">Explore Minchi AI<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Link></Reveal></div></div></section>

      <section className="bg-[#f4f5f8] py-24 lg:py-32"><div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[.85fr_1.15fr] lg:px-10"><div className="max-w-xl"><Reveal><span className="text-xs font-bold uppercase tracking-[.2em] text-[#6b7299]">Everywhere you work</span></Reveal><Reveal delay={1}><h2 className="mt-5 font-display text-4xl font-bold leading-[1.04] tracking-tightest text-[#15162a] sm:text-5xl">Your headquarters goes wherever you go.</h2></Reveal><Reveal delay={2}><p className="mt-6 text-lg leading-relaxed text-[#4a5079]">Access MinchiHQ from your mobile, tablet or desktop. Capture information on the move and return to the bigger picture whenever you need it.</p></Reveal><Reveal delay={3}><div className="mt-8 flex flex-wrap gap-5 text-sm font-semibold text-[#2e3454]"><span className="inline-flex items-center gap-2"><Smartphone className="h-4 w-4 text-[#ff5c1a]" /> Mobile</span><span className="inline-flex items-center gap-2"><Tablet className="h-4 w-4 text-[#ff5c1a]" /> Tablet</span><span className="inline-flex items-center gap-2"><BarChart3 className="h-4 w-4 text-[#ff5c1a]" /> Desktop</span></div></Reveal></div><Reveal delay={2}><DeviceStackVisual /></Reveal></div></section>

      <section className="py-24 lg:py-32"><div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10"><div className="max-w-2xl"><Reveal><span className="text-xs font-bold uppercase tracking-[.2em] text-[#ff5c1a]">More than software</span></Reveal><Reveal delay={1}><h2 className="mt-5 font-display text-4xl font-bold leading-[1.04] tracking-tightest text-[#15162a] sm:text-5xl">A smarter way to get business done.</h2></Reveal><Reveal delay={2}><p className="mt-6 text-lg leading-relaxed text-[#4a5079]">MinchiHQ starts with a simple digital headquarters. As your business evolves, optional technology, operational support and professional expertise can help you move from information to outcomes.</p></Reveal></div><Reveal delay={2}><div className="mt-12 grid gap-3 rounded-3xl bg-[#15162a] p-5 sm:grid-cols-5 sm:p-8"><div className="flex flex-col justify-center sm:col-span-2"><p className="text-xs font-bold uppercase tracking-[.18em] text-[#ffcb01]">Outcome-as-a-Service</p><p className="mt-4 font-display text-2xl font-bold leading-tight text-white">Technology and people, arranged around what your business needs next.</p></div>{['Technology','AI','Automation','People','Expertise'].map((item, i) => <div key={item} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 sm:flex-col sm:items-start sm:justify-end"><span className="font-display text-xl font-bold text-white/30">0{i + 1}</span><span className="text-sm font-semibold text-white">{item}</span></div>)}</div></Reveal></div></section>

      <section className="bg-[#f4f5f8] py-24 lg:py-32"><div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10"><div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end"><div className="max-w-2xl"><Reveal><span className="text-xs font-bold uppercase tracking-[.2em] text-[#6b7299]">Your business. Your pace.</span></Reveal><Reveal delay={1}><h2 className="mt-5 font-display text-4xl font-bold leading-[1.04] tracking-tightest text-[#15162a] sm:text-5xl">Start simple. Grow without limits.</h2></Reveal><Reveal delay={2}><p className="mt-5 text-lg leading-relaxed text-[#4a5079]">Start with MinchiHQ and activate additional capabilities only when your business needs them. Nothing is compulsory.</p></Reveal></div><Link to="/how-it-works" className="group inline-flex items-center gap-2 text-sm font-bold text-[#15162a] hover:gap-3">See how it grows<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Link></div><div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{extensions.map((item, i) => <Reveal key={item.title} delay={((i % 3) + 1) as 1 | 2 | 3}><Link to={item.to} className="group rounded-2xl border border-[#e8eaf0] bg-white p-6 transition-all hover:-translate-y-1 hover:border-[#ffcb01] hover:shadow-[0_18px_45px_-24px_rgba(21,22,42,.3)]"><div className="flex items-center justify-between"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#f4f5f8] text-[#4a5079] transition-colors group-hover:bg-[#15162a] group-hover:text-white"><item.icon className="h-4 w-4" /></span><ArrowUpRight className="h-4 w-4 text-[#9ba1ba] transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" /></div><h3 className="mt-5 font-display text-lg font-bold text-[#15162a]">{item.title}</h3><p className="mt-2 text-sm leading-relaxed text-[#6b7299]">{item.body}</p><ul className="mt-4 space-y-2">{item.points.map((point) => <li key={point} className="flex items-start gap-2 text-xs text-[#4a5079]"><Check className="mt-0.5 h-3 w-3 shrink-0 text-[#ff5c1a]" />{point}</li>)}</ul><span className="mt-5 block text-xs font-bold text-[#ff5c1a]">Explore {item.title.replace('Minchi ', '')}</span></Link></Reveal>)}</div></div></section>

      <section className="py-24 lg:py-32"><div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[.8fr_1.2fr] lg:px-10"><div className="max-w-xl"><Reveal><span className="text-xs font-bold uppercase tracking-[.2em] text-[#6b7299]">Open and connected</span></Reveal><Reveal delay={1}><h2 className="mt-5 font-display text-4xl font-bold leading-[1.04] tracking-tightest text-[#15162a] sm:text-5xl">Keep the tools you love. Connect everything to your headquarters.</h2></Reveal><Reveal delay={2}><p className="mt-6 text-lg leading-relaxed text-[#4a5079]">Your business may already use banking services, accounting platforms, POS, CRM and other tools. MinchiHQ is designed to connect with supported systems and keep the wider picture close.</p></Reveal><Reveal delay={3}><Link to="/apis" className="group mt-8 inline-flex items-center gap-2 text-sm font-bold text-[#15162a] hover:gap-3">Explore APIs and integrations<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Link></Reveal></div><Reveal delay={2}><ConnectionVisual /></Reveal></div></section>

      <section className="bg-[#15162a] py-24 text-white lg:py-32"><div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10"><div className="max-w-2xl"><Reveal><span className="text-xs font-bold uppercase tracking-[.2em] text-[#ffcb01]">Every business. Everywhere.</span></Reveal><Reveal delay={1}><h2 className="mt-5 font-display text-4xl font-bold leading-[1.04] tracking-tightest sm:text-5xl">Built for the way business really happens.</h2></Reveal><Reveal delay={2}><p className="mt-5 text-lg leading-relaxed text-white/65">From an individual entrepreneur to a growing company or a larger organization, every business needs a clearer way to understand its information.</p></Reveal></div><div className="mt-12 grid gap-3 sm:grid-cols-3 lg:grid-cols-6">{['Entrepreneurs','Startups','Small businesses','Growing companies','Multi-location','Large enterprises'].map((item, i) => <Reveal key={item} delay={((i % 3) + 1) as 1 | 2 | 3}><div className="rounded-2xl border border-white/10 bg-white/5 p-5"><span className="font-display text-2xl font-bold text-white/25">0{i + 1}</span><p className="mt-8 text-sm font-semibold text-white">{item}</p></div></Reveal>)}</div></div></section>

      <section className="py-24 lg:py-32"><div className="mx-auto max-w-4xl px-5 sm:px-8 lg:px-10"><div className="text-center"><Reveal><span className="text-xs font-bold uppercase tracking-[.2em] text-[#6b7299]">Questions, answered</span></Reveal><Reveal delay={1}><h2 className="mt-5 font-display text-4xl font-bold tracking-tightest text-[#15162a] sm:text-5xl">A clearer way to get started.</h2></Reveal></div><div className="mt-12 divide-y divide-[#e8eaf0] border-y border-[#e8eaf0]">{faqs.map(([question, answer], index) => <div key={question}><button type="button" onClick={() => setOpenFaq(openFaq === index ? null : index)} className="flex w-full items-center justify-between gap-6 py-5 text-left" aria-expanded={openFaq === index}><span className="text-sm font-bold text-[#15162a] sm:text-base">{question}</span><ChevronDown className={`h-4 w-4 shrink-0 text-[#ff5c1a] transition-transform ${openFaq === index ? 'rotate-180' : ''}`} /></button><div className={`grid transition-[grid-template-rows,opacity] duration-300 ${openFaq === index ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}><div className="overflow-hidden"><p className="max-w-3xl pb-5 text-sm leading-relaxed text-[#6b7299]">{answer}</p></div></div></div>)}</div></div></section>

      <section className="relative overflow-hidden bg-[#15162a] py-24 text-center lg:py-32"><div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#ff5c1a]/20 blur-3xl" aria-hidden="true" /><div className="relative mx-auto max-w-3xl px-5 sm:px-8"><Reveal><h2 className="font-display text-4xl font-bold leading-[1.04] tracking-tightest text-white sm:text-5xl">Your business deserves a better headquarters.</h2></Reveal><Reveal delay={1}><p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-white/65">Start with a simple upload. Discover a clearer way to understand your business.</p></Reveal><Reveal delay={2}><div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row"><Link to="/contact" className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#ff5c1a] to-[#ffcb01] px-6 py-4 text-sm font-bold text-white transition-all hover:gap-3 hover:shadow-[0_18px_45px_-15px_rgba(255,92,26,.6)]">Get started<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Link><Link to="/contact" className="group inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-6 py-4 text-sm font-bold text-white transition-all hover:gap-3 hover:bg-white/5">Talk to us<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></Link></div></Reveal></div></section>
    </>
  );
}
