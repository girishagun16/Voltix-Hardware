import React from 'react';
import { ArrowDown, ShieldCheck, Zap, RotateCcw, Tag } from 'lucide-react';
import { HERO_IMAGE } from '../data/products';

interface HeroProps {
  onExploreClick: () => void;
  onBrowseDealsClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreClick, onBrowseDealsClick }) => {
  return (
    <section className="relative bg-[#0F172A] text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Editorial Value Proposition */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-amber-400">
              <span>Voltix Electronics</span>
              <span aria-hidden="true">·</span>
              <span>Flagships, Audio &amp; Bench Gear</span>
            </div>

            <h1
              className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight"
              style={{ textWrap: 'balance' }}
            >
              Upgrade Your Tech Life with precision electronics.
            </h1>

            <p className="text-slate-300 text-base sm:text-lg max-w-xl font-normal leading-relaxed">
              Shop the latest 5G smartphones, M4 laptops, reference ANC audio, OLED displays, and
              bench-verified prototyping hardware — all backed by rapid express dispatch.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={onExploreClick}
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm rounded-lg shadow-sm transition-all transform active:scale-95 cursor-pointer"
              >
                <span>Shop All Gadgets</span>
                <ArrowDown className="w-4 h-4" />
              </button>
              <button
                onClick={onBrowseDealsClick}
                className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-semibold text-white bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg transition-colors cursor-pointer"
              >
                <Tag className="w-4 h-4 text-amber-400" />
                <span>Today&apos;s Deals</span>
              </button>
            </div>

            {/* Storefront Trust Anchors */}
            <div className="pt-8 border-t border-slate-800 grid grid-cols-3 gap-4 text-xs text-slate-300">
              <div className="space-y-1">
                <div className="flex items-center gap-1.5 font-semibold text-white">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Genuine Warranty</span>
                </div>
                <p className="text-slate-400 text-[11px]">Official manufacturer &amp; store coverage</p>
              </div>

              <div className="space-y-1">
                <div className="flex items-center gap-1.5 font-semibold text-white">
                  <Zap className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>Same-Day Dispatch</span>
                </div>
                <p className="text-slate-400 text-[11px]">Orders before 2 PM ship daily</p>
              </div>

              <div className="space-y-1">
                <div className="flex items-center gap-1.5 font-semibold text-white">
                  <RotateCcw className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span>30-Day Returns</span>
                </div>
                <p className="text-slate-400 text-[11px]">Hassle-free hardware inspection window</p>
              </div>
            </div>
          </div>

          {/* Right Column: Hero Showcase Visual */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-slate-800 bg-slate-900 group">
              <img
                src={HERO_IMAGE}
                alt="Voltix Electronics Showcase"
                className="w-full aspect-16/9 sm:aspect-4/3 object-cover object-center group-hover:scale-102 transition-transform duration-500 ease-out"
                loading="eager"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent pointer-events-none" />

              {/* Caption Overlay */}
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-slate-200 gap-3">
                <div className="bg-slate-900/85 backdrop-blur-sm px-3.5 py-2 rounded-lg border border-slate-700">
                  <span className="font-semibold text-amber-400">Discover the Latest Technology · </span>
                  <span>57+ Verified Electronics in Stock</span>
                </div>
                <div className="hidden sm:block text-slate-300 font-mono text-[11px] bg-slate-900/75 px-2.5 py-1.5 rounded-lg border border-slate-700/80">
                  Code: VOLT10
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
