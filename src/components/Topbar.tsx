import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Menu, Search, ExternalLink, X } from "lucide-react";
import { pages } from "../data/docs";

export default function Topbar({ onMenu }: { onMenu: () => void }) {
  const [query, setQuery] = useState("");
  const [focused, setFocused] = useState(false);
  const navigate = useNavigate();
  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return pages.filter((page) => `${page.title} ${page.description} ${page.group}`.toLowerCase().includes(q)).slice(0, 6);
  }, [query]);

  function go(slug: string) {
    navigate(`/docs/${slug}`);
    setQuery("");
    setFocused(false);
  }

  return <header className="sticky top-0 z-20 flex h-[72px] items-center justify-between border-b border-line bg-white/95 px-4 backdrop-blur sm:px-8">
    <button onClick={onMenu} className="mr-3 rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden" aria-label="Open navigation"><Menu size={20} /></button>
    <div className="relative w-full max-w-[430px]">
      <div className="flex h-10 items-center gap-2 rounded-lg border border-line bg-canvas px-3 focus-within:border-brand focus-within:ring-2 focus-within:ring-blue-100">
        <Search size={16} className="shrink-0 text-slate-400" />
        <input value={query} onChange={(e) => setQuery(e.target.value)} onFocus={() => setFocused(true)} onBlur={() => window.setTimeout(() => setFocused(false), 150)} onKeyDown={(e) => { if (e.key === "Enter" && results[0]) go(results[0].slug); if (e.key === "Escape") setQuery(""); }} placeholder="Search documentation..." className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400" />
        {query && <button onMouseDown={(e) => e.preventDefault()} onClick={() => setQuery("")} aria-label="Clear search"><X size={14} className="text-slate-400" /></button>}
        <kbd className="hidden rounded border border-line bg-white px-1.5 py-0.5 text-[10px] text-slate-400 sm:block">⌘ K</kbd>
      </div>
      {focused && query && <div className="absolute left-0 right-0 top-12 z-50 overflow-hidden rounded-xl border border-line bg-white p-2 shadow-soft">
        {results.length ? results.map((result) => <button key={result.slug} onMouseDown={(e) => e.preventDefault()} onClick={() => go(result.slug)} className="block w-full rounded-lg px-3 py-2 text-left hover:bg-slate-50"><span className="block text-sm font-semibold text-ink">{result.title}</span><span className="mt-0.5 block truncate text-xs text-slate-500">{result.description}</span></button>) : <p className="px-3 py-4 text-sm text-slate-500">No matching documentation found.</p>}
      </div>}
    </div>
    <div className="ml-4 hidden items-center gap-5 sm:flex">
      <span className="text-xs font-medium text-slate-500">API version <strong className="ml-1 text-navy">v1</strong></span>
      <a href="mailto:developers@bnwpay.com" className="flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-brand">Support <ExternalLink size={13} /></a>
    </div>
  </header>;
}