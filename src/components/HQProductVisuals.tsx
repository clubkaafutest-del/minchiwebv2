import type { LucideIcon } from 'lucide-react';
import {
  ArrowDownRight,
  ArrowUpRight,
  Banknote,
  BarChart3,
  BrainCircuit,
  Check,
  ChevronRight,
  CircleDollarSign,
  FileCheck2,
  FileText,
  FolderOpen,
  LayoutDashboard,
  MessageCircle,
  ReceiptText,
  ScanLine,
  Search,
  Sparkles,
  WalletCards,
} from 'lucide-react';

const records = [
  { label: 'Purchase invoice', meta: 'Today · LKR 24,900', icon: ReceiptText },
  { label: 'Bank statement', meta: 'Today · LKR 482,000', icon: Banknote },
  { label: 'Lease agreement', meta: 'Yesterday · Document', icon: FileCheck2 },
];

const navItems = [
  { label: 'Home', icon: LayoutDashboard, active: true },
  { label: 'Records', icon: FolderOpen },
  { label: 'Accounts', icon: WalletCards },
  { label: 'Insights', icon: BarChart3 },
];

function WindowDots() {
  return (
    <div className="flex items-center gap-1.5" aria-hidden="true">
      <span className="h-2 w-2 rounded-full bg-[#ff8060]" />
      <span className="h-2 w-2 rounded-full bg-[#ffc857]" />
      <span className="h-2 w-2 rounded-full bg-[#8fcf75]" />
    </div>
  );
}

function MiniChart({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`relative overflow-hidden rounded-xl bg-[#fff8ed] ${compact ? 'h-16' : 'h-24'}`}>
      <div className="absolute inset-x-3 top-3 flex flex-col gap-3 opacity-40">
        <span className="h-px bg-[#d9cdbd]" />
        <span className="h-px bg-[#d9cdbd]" />
        <span className="h-px bg-[#d9cdbd]" />
      </div>
      <svg viewBox="0 0 260 100" className="absolute inset-0 h-full w-full" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 74 C28 64 38 68 60 58 S94 63 116 47 S148 51 172 36 S207 48 232 25 S248 26 260 18 L260 100 L0 100 Z" fill="#ffcb01" fillOpacity=".23" />
        <path d="M0 74 C28 64 38 68 60 58 S94 63 116 47 S148 51 172 36 S207 48 232 25 S248 26 260 18" fill="none" stroke="#ff8b18" strokeWidth="3" strokeLinecap="round" />
        <circle cx="232" cy="25" r="4" fill="#ff5c1a" />
      </svg>
    </div>
  );
}

export function DashboardMockup({ className = '' }: { className?: string }) {
  return (
    <div className={`relative ${className}`}>
      <div className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-br from-[#ffcb01]/20 via-transparent to-[#ff5c1a]/10 blur-2xl" aria-hidden="true" />
      <div className="relative overflow-hidden rounded-[1.6rem] border border-[#dfe2e8] bg-[#fbfcfe] shadow-[0_30px_90px_-34px_rgba(21,22,42,.45)]">
        <div className="flex items-center justify-between border-b border-[#e8eaf0] bg-white px-4 py-3 sm:px-5">
          <div className="flex items-center gap-3"><WindowDots /><span className="text-[10px] font-semibold text-[#9ba1ba]">minchi / headquarters</span></div>
          <div className="flex items-center gap-2"><span className="hidden rounded-full bg-[#f4f5f8] px-3 py-1 text-[10px] font-medium text-[#6b7299] sm:inline">This month</span><span className="h-6 w-6 rounded-full bg-[#15162a]/10" /></div>
        </div>
        <div className="grid min-h-[360px] grid-cols-[76px_1fr] sm:grid-cols-[124px_1fr]">
          <aside className="border-r border-[#e8eaf0] bg-white p-2.5 sm:p-4">
            <div className="mb-7 flex items-center gap-1.5"><span className="h-5 w-5 rounded-md bg-gradient-to-br from-[#ff5c1a] to-[#ffcb01]" /><span className="hidden text-[11px] font-bold text-[#15162a] sm:inline">MinchiHQ</span></div>
            <div className="space-y-2">
              {navItems.map((item) => <div key={item.label} className={`flex items-center gap-2 rounded-lg px-2 py-2 text-[9px] font-semibold ${item.active ? 'bg-[#fff0e8] text-[#ff5c1a]' : 'text-[#747b93]'}`}><item.icon className="h-3.5 w-3.5 shrink-0" /><span className="hidden sm:inline">{item.label}</span></div>)}
            </div>
            <div className="mt-16 hidden rounded-lg bg-[#f4f5f8] p-2 sm:block"><span className="block text-[8px] font-semibold text-[#15162a]">Business workspace</span><span className="mt-1 block text-[7px] text-[#9ba1ba]">Your information, together</span></div>
          </aside>
          <div className="bg-[#fbfcfe] p-4 sm:p-6">
            <div className="flex items-start justify-between gap-3"><div><p className="text-[9px] font-medium text-[#9ba1ba]">Welcome back</p><h3 className="mt-1 text-lg font-bold tracking-[-.04em] text-[#15162a] sm:text-2xl">Your business, at a glance.</h3></div><div className="hidden items-center gap-1.5 rounded-full border border-[#e8eaf0] bg-white px-2.5 py-1.5 text-[9px] text-[#6b7299] sm:flex"><Search className="h-3 w-3" /> Search</div></div>
            <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {[['Revenue','LKR 3.25M','+14%'],['Expenses','LKR 770K','+6%'],['Net profit','LKR 2.48M','+12%'],['Cash balance','LKR 4.86M','Ready']].map(([label, value, trend], index) => <div key={label} className="rounded-xl border border-[#e8eaf0] bg-white p-3"><p className="text-[8px] text-[#9ba1ba]">{label}</p><p className="mt-2 text-[13px] font-bold tracking-[-.03em] text-[#15162a] sm:text-[15px]">{value}</p><p className={`mt-1 text-[8px] font-semibold ${index === 1 ? 'text-[#ff5c1a]' : 'text-[#27a34a]'}`}>{trend}</p></div>)}
            </div>
            <div className="mt-3 grid gap-3 sm:grid-cols-[1.25fr_.75fr]">
              <div className="rounded-xl border border-[#e8eaf0] bg-white p-3"><div className="mb-2 flex items-center justify-between"><p className="text-[10px] font-bold text-[#15162a]">Business performance</p><span className="text-[8px] text-[#9ba1ba]">Dec 2026</span></div><MiniChart /></div>
              <div className="rounded-xl bg-gradient-to-br from-[#ff5c1a] to-[#ffb909] p-3 text-white"><ScanLine className="h-5 w-5" /><p className="mt-5 text-[12px] font-bold">Capture a record</p><p className="mt-1 text-[8px] leading-relaxed text-white/80">Receipt, invoice, statement or any document.</p><span className="mt-3 inline-flex rounded-full bg-white px-2.5 py-1 text-[8px] font-bold text-[#15162a]">Upload or scan</span></div>
            </div>
            <div className="mt-3 grid gap-3 sm:grid-cols-[1fr_1fr]"><div className="rounded-xl border border-[#e8eaf0] bg-white p-3"><div className="flex items-center justify-between"><p className="text-[10px] font-bold text-[#15162a]">Recent records</p><span className="text-[8px] font-semibold text-[#ff5c1a]">View all</span></div><div className="mt-2 space-y-2">{records.map((record) => <div key={record.label} className="flex items-center gap-2 border-t border-[#f0f1f4] pt-2"><span className="rounded-md bg-[#f4f5f8] p-1.5"><record.icon className="h-3 w-3 text-[#4a5079]" /></span><span className="min-w-0 flex-1"><span className="block truncate text-[9px] font-semibold text-[#15162a]">{record.label}</span><span className="block text-[8px] text-[#9ba1ba]">{record.meta}</span></span><ChevronRight className="h-3 w-3 text-[#9ba1ba]" /></div>)}</div></div><div className="rounded-xl border border-[#e8eaf0] bg-white p-3"><div className="flex items-center gap-1.5"><Sparkles className="h-3.5 w-3.5 text-[#ff8b18]" /><p className="text-[10px] font-bold text-[#15162a]">AI insight</p></div><div className="mt-3 rounded-lg bg-[#fff8ed] p-3"><p className="text-[10px] font-semibold leading-relaxed text-[#2e3454]">Revenue is up 14% compared with last month.</p><div className="mt-2 flex items-center gap-1 text-[8px] font-semibold text-[#27a34a]"><ArrowUpRight className="h-3 w-3" /> Growing steadily</div></div></div></div>
          </div>
        </div>
      </div>
      <div className="absolute -bottom-5 -left-4 hidden rounded-2xl border border-[#e8eaf0] bg-white p-3 shadow-[0_18px_45px_-24px_rgba(21,22,42,.4)] sm:block"><div className="flex items-center gap-2"><span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#fff0e8]"><BrainCircuit className="h-4 w-4 text-[#ff5c1a]" /></span><span><span className="block text-[9px] font-bold text-[#15162a]">Ask Minchi AI</span><span className="block text-[8px] text-[#9ba1ba]">Answers from your records</span></span></div></div>
      <div className="absolute -bottom-8 right-3 z-10 block aspect-[9/19] w-[78px] overflow-hidden rounded-[1.15rem] border-[4px] border-[#15162a] bg-white p-1.5 shadow-[0_20px_50px_-20px_rgba(21,22,42,.45)] sm:-bottom-10 sm:right-8 sm:w-[108px]"><div className="mx-auto h-1.5 w-7 rounded-full bg-[#15162a]" /><p className="mt-3 text-[7px] font-bold text-[#15162a]">Good evening</p><div className="mt-2 overflow-hidden rounded-md"><MiniChart compact /></div><div className="mt-2 space-y-1.5"><span className="block h-2 rounded-full bg-[#f4f5f8]" /><span className="block h-2 w-3/4 rounded-full bg-[#fff0e8]" /><span className="block h-2 rounded-full bg-[#f4f5f8]" /></div></div>
    </div>
  );
}

export function CaptureFlowVisual({ className = '' }: { className?: string }) {
  return <div className={`grid items-center gap-3 sm:grid-cols-[1fr_auto_1fr_auto_1fr] ${className}`}>
    <DocumentTile icon={ReceiptText} label="Invoice" meta="Captured" accent />
    <FlowArrow />
    <div className="relative rounded-2xl border border-[#ffcb01]/50 bg-[#fffaf0] p-5 text-center"><span className="mx-auto flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#ff5c1a] to-[#ffcb01] text-white"><BrainCircuit className="h-5 w-5" /></span><p className="mt-3 text-xs font-bold text-[#15162a]">Minchi understands</p><p className="mt-1 text-[10px] text-[#6b7299]">Reads the useful details</p><span className="absolute -right-1.5 -top-1.5 h-3 w-3 rounded-full bg-[#ff5c1a] shadow-[0_0_0_4px_#fffaf0]" /></div>
    <FlowArrow />
    <div className="rounded-2xl border border-[#e8eaf0] bg-white p-5"><div className="flex items-center gap-2"><span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#f4f5f8]"><FolderOpen className="h-4 w-4 text-[#4a5079]" /></span><span><p className="text-xs font-bold text-[#15162a]">Organized record</p><p className="text-[10px] text-[#9ba1ba]">Ready to explore</p></span></div><div className="mt-4 space-y-2"><span className="block h-2 w-4/5 rounded-full bg-[#e8eaf0]" /><span className="block h-2 w-3/5 rounded-full bg-[#fff0e8]" /></div></div>
  </div>;
}

function DocumentTile({ icon: Icon, label, meta, accent = false }: { icon: LucideIcon; label: string; meta: string; accent?: boolean }) {
  return <div className="rounded-2xl border border-[#e8eaf0] bg-white p-5"><div className="flex items-center gap-3"><span className={`flex h-11 w-11 items-center justify-center rounded-2xl ${accent ? 'bg-[#fff0e8] text-[#ff5c1a]' : 'bg-[#f4f5f8] text-[#4a5079]'}`}><Icon className="h-5 w-5" /></span><span><p className="text-xs font-bold text-[#15162a]">{label}</p><p className="mt-1 text-[10px] text-[#9ba1ba]">{meta}</p></span></div><div className="mt-5 space-y-2"><span className="block h-2 w-full rounded-full bg-[#f4f5f8]" /><span className="block h-2 w-4/5 rounded-full bg-[#f4f5f8]" /><span className="block h-2 w-2/5 rounded-full bg-[#fff0e8]" /></div></div>;
}

function FlowArrow() {
  return <div className="hidden items-center justify-center sm:flex"><ArrowUpRight className="h-5 w-5 text-[#ff8b18]" /></div>;
}

export type FeatureKind = 'home' | 'records' | 'accounts' | 'insights';

export function FeatureMockup({ kind, className = '' }: { kind: FeatureKind; className?: string }) {
  const content: Record<FeatureKind, { title: string; subtitle: string; icon: LucideIcon }> = {
    home: { title: 'Your business overview', subtitle: 'Everything important, at a glance.', icon: LayoutDashboard },
    records: { title: 'Records library', subtitle: 'The information behind your business.', icon: FolderOpen },
    accounts: { title: 'Accounts overview', subtitle: 'See where your money sits.', icon: WalletCards },
    insights: { title: 'Business insights', subtitle: 'Patterns worth paying attention to.', icon: BarChart3 },
  };
  const current = content[kind];
  return <div className={`overflow-hidden rounded-2xl border border-[#dfe2e8] bg-[#fbfcfe] shadow-[0_24px_70px_-34px_rgba(21,22,42,.35)] ${className}`}>
    <div className="flex items-center justify-between border-b border-[#e8eaf0] bg-white px-4 py-3"><div className="flex items-center gap-2"><WindowDots /><span className="ml-2 text-[9px] font-semibold text-[#9ba1ba]">MinchiHQ</span></div><span className="h-5 w-5 rounded-full bg-[#15162a]/10" /></div>
    <div className="grid min-h-[255px] grid-cols-[54px_1fr] sm:grid-cols-[84px_1fr]"><div className="border-r border-[#e8eaf0] bg-white p-2"><span className="mb-5 block h-5 w-5 rounded-md bg-gradient-to-br from-[#ff5c1a] to-[#ffcb01]" />{navItems.map((item) => <div key={item.label} className={`mb-2 flex items-center justify-center rounded-md p-2 ${item.label.toLowerCase() === kind ? 'bg-[#fff0e8]' : ''}`}><item.icon className={`h-3.5 w-3.5 ${item.label.toLowerCase() === kind ? 'text-[#ff5c1a]' : 'text-[#9ba1ba]'}`} /></div>)}</div><div className="p-4 sm:p-5"><div className="flex items-start justify-between"><div><p className="text-[8px] font-medium text-[#9ba1ba]">MinchiHQ / {kind}</p><div className="mt-1 flex items-center gap-2"><current.icon className="h-4 w-4 text-[#ff5c1a]" /><h3 className="text-sm font-bold text-[#15162a]">{current.title}</h3></div><p className="mt-1 text-[9px] text-[#6b7299]">{current.subtitle}</p></div><span className="rounded-full bg-[#f4f5f8] px-2 py-1 text-[8px] text-[#6b7299]">This month</span></div><FeatureBody kind={kind} /></div></div>
  </div>;
}

function FeatureBody({ kind }: { kind: FeatureKind }) {
  if (kind === 'records') return <div className="mt-5 grid gap-2 sm:grid-cols-2">{records.concat([{ label: 'Employment document', meta: 'Last week · File', icon: FileText }]).map((record) => <div key={record.label} className="flex items-center gap-2 rounded-xl border border-[#e8eaf0] bg-white p-2.5"><span className="rounded-lg bg-[#f4f5f8] p-2"><record.icon className="h-3.5 w-3.5 text-[#4a5079]" /></span><span className="min-w-0"><span className="block truncate text-[9px] font-semibold text-[#15162a]">{record.label}</span><span className="block text-[8px] text-[#9ba1ba]">{record.meta}</span></span></div>)}</div>;
  if (kind === 'accounts') return <div className="mt-5 grid grid-cols-2 gap-2">{[['Bank','LKR 3.25M',CircleDollarSign],['Cash','LKR 420K',Banknote],['Card','LKR 180K',WalletCards],['Wallet','LKR 1.01M',WalletCards]].map(([label,value,Icon]) => <div key={String(label)} className="rounded-xl border border-[#e8eaf0] bg-white p-3"><Icon className="h-4 w-4 text-[#ff8b18]" /><p className="mt-2 text-[9px] text-[#9ba1ba]">{String(label)}</p><p className="mt-1 text-xs font-bold text-[#15162a]">{String(value)}</p></div>)}</div>;
  if (kind === 'insights') return <div className="mt-5 grid gap-2 sm:grid-cols-[1fr_.7fr]"><div className="rounded-xl border border-[#e8eaf0] bg-white p-3"><div className="flex items-center justify-between"><span className="text-[9px] font-bold text-[#15162a]">Performance trend</span><span className="text-[8px] font-semibold text-[#27a34a]">+12%</span></div><div className="mt-3"><MiniChart compact /></div></div><div className="rounded-xl bg-[#fff8ed] p-3"><Sparkles className="h-4 w-4 text-[#ff8b18]" /><p className="mt-3 text-[10px] font-bold leading-relaxed text-[#2e3454]">Operating expenses are your largest category this month.</p></div></div>;
  return <div className="mt-5 grid gap-2 sm:grid-cols-[1.3fr_.7fr]"><div className="rounded-xl border border-[#e8eaf0] bg-white p-3"><p className="text-[9px] font-bold text-[#15162a]">Business performance</p><div className="mt-3"><MiniChart compact /></div></div><div className="rounded-xl bg-gradient-to-br from-[#ff5c1a] to-[#ffb909] p-3 text-white"><ScanLine className="h-4 w-4" /><p className="mt-4 text-[10px] font-bold">Capture a record</p><p className="mt-1 text-[8px] text-white/80">Upload or scan.</p></div></div>;
}

export function AIChatVisual({ className = '' }: { className?: string }) {
  return <div className={`relative overflow-hidden rounded-[1.75rem] bg-[#15162a] p-5 text-white shadow-[0_28px_80px_-30px_rgba(21,22,42,.6)] sm:p-7 ${className}`}><div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#ff5c1a]/20 blur-3xl" aria-hidden="true" /><div className="relative"><div className="flex items-center justify-between border-b border-white/10 pb-4"><div className="flex items-center gap-2"><span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-[#ff5c1a] to-[#ffcb01]"><BrainCircuit className="h-4 w-4" /></span><span><span className="block text-xs font-bold">Minchi AI</span><span className="block text-[9px] text-white/50">Connected to your headquarters</span></span></div><span className="flex items-center gap-1 text-[9px] text-[#ffcb01]"><span className="h-1.5 w-1.5 rounded-full bg-[#ffcb01]" /> Ready</span></div><div className="space-y-3 py-5"><div className="ml-auto max-w-[82%] rounded-2xl rounded-tr-sm bg-white/10 px-4 py-3 text-[11px] leading-relaxed text-white/90">How did my business perform last month?</div><div className="max-w-[88%] rounded-2xl rounded-tl-sm bg-white px-4 py-3 text-[11px] leading-relaxed text-[#2e3454]"><span className="mb-1 flex items-center gap-1.5 text-[9px] font-bold text-[#ff5c1a]"><Sparkles className="h-3 w-3" /> Minchi AI</span>Your revenue increased compared with the previous month. Your largest expense category was operating expenses.</div></div><div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 text-[10px] text-white/40"><MessageCircle className="h-3.5 w-3.5" /> Ask about your business...</div></div></div>;
}

export function DeviceStackVisual({ className = '' }: { className?: string }) {
  return <div className={`relative h-[330px] sm:h-[390px] ${className}`}><div className="absolute left-1/2 top-4 aspect-[16/10] w-[86%] -translate-x-1/2 overflow-hidden rounded-2xl border border-[#dfe2e8] bg-white p-2 shadow-[0_24px_70px_-30px_rgba(21,22,42,.4)] sm:top-0 sm:w-[72%]"><div className="rounded-xl bg-[#fbfcfe] p-3"><div className="flex items-center justify-between"><WindowDots /><span className="h-3 w-16 rounded-full bg-[#f4f5f8]" /></div><div className="mt-4 grid grid-cols-3 gap-2"><span className="h-20 rounded-lg bg-[#fff8ed]" /><span className="col-span-2 h-20 rounded-lg bg-[#f4f5f8]"><MiniChart compact /></span></div><div className="mt-2 grid grid-cols-3 gap-2"><span className="col-span-2 h-12 rounded-lg bg-[#f4f5f8]" /><span className="h-12 rounded-lg bg-gradient-to-br from-[#ff5c1a] to-[#ffcb01]" /></div></div></div><div className="absolute bottom-2 left-3 aspect-[9/19] w-[30%] overflow-hidden rounded-[1.5rem] border-[5px] border-[#15162a] bg-white p-2 shadow-[0_20px_50px_-20px_rgba(21,22,42,.5)] sm:left-12 sm:w-[22%]"><div className="h-2 w-8 rounded-full bg-[#15162a] mx-auto" /><p className="mt-4 text-[8px] font-bold text-[#15162a]">Good evening</p><div className="mt-2 h-14 rounded-lg bg-[#fff8ed]"><MiniChart compact /></div><div className="mt-2 space-y-1.5"><span className="block h-2 rounded-full bg-[#f4f5f8]" /><span className="block h-2 w-3/4 rounded-full bg-[#f4f5f8]" /></div></div><div className="absolute bottom-0 right-2 aspect-[4/3] w-[33%] overflow-hidden rounded-[1.2rem] border-4 border-[#15162a] bg-white p-2 shadow-[0_20px_50px_-20px_rgba(21,22,42,.5)] sm:right-10 sm:w-[24%]"><div className="h-1.5 w-6 rounded-full bg-[#15162a] mx-auto" /><p className="mt-3 text-[7px] font-bold text-[#15162a]">Your records</p><div className="mt-2 space-y-2"><span className="block h-7 rounded-md bg-[#f4f5f8]" /><span className="block h-7 rounded-md bg-[#fff0e8]" /><span className="block h-7 rounded-md bg-[#f4f5f8]" /></div></div></div>;
}

export function ConnectionVisual({ className = '' }: { className?: string }) {
  const systems: { label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { label: 'Banking', icon: Banknote },
    { label: 'Accounting', icon: FileText },
    { label: 'POS', icon: ReceiptText },
    { label: 'CRM', icon: UsersIcon },
    { label: 'Payroll', icon: WalletCards },
    { label: 'APIs', icon: LinkIcon },
  ];
  return <div className={`relative grid gap-5 sm:grid-cols-[1fr_auto_1fr] sm:items-center ${className}`}><div className="grid grid-cols-2 gap-2 sm:grid-cols-2">{systems.map((system) => <div key={system.label} className="flex items-center gap-2 rounded-xl border border-[#e8eaf0] bg-white px-3 py-3"><system.icon className="h-4 w-4 text-[#6b7299]" /><span className="text-[10px] font-semibold text-[#4a5079]">{system.label}</span></div>)}</div><div className="flex items-center justify-center"><div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#15162a] shadow-[0_15px_40px_-15px_rgba(21,22,42,.4)]"><span className="h-8 w-8 rounded-xl bg-gradient-to-br from-[#ff5c1a] to-[#ffcb01]" /></div></div><div className="rounded-2xl border border-[#ffcb01]/40 bg-[#fffaf0] p-5"><Sparkles className="h-5 w-5 text-[#ff8b18]" /><p className="mt-4 text-sm font-bold text-[#15162a]">One clearer picture</p><p className="mt-1 text-[10px] leading-relaxed text-[#6b7299]">Connect supported systems and keep the context around your business in one place.</p></div></div>;
}

function UsersIcon({ className = '' }: { className?: string }) { return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></svg>; }
function LinkIcon({ className = '' }: { className?: string }) { return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" /><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" /></svg>; }
