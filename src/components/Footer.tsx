import React from 'react';
import { Truck, ShieldCheck, Mail, Phone, MapPin } from 'lucide-react';

interface FooterProps {
  onOpenLogistics: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenLogistics }) => {
  return (
    <footer id="guarantee" className="bg-[#0B1120] text-slate-400 text-xs border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Col 1: Brand & Philosophy */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-white font-bold text-base">
              <span className="w-6 h-6 rounded bg-amber-500 text-slate-950 flex items-center justify-center font-mono text-xs font-black">
                V
              </span>
              <span>Voltix Hardware</span>
            </div>
            <p className="text-slate-400 leading-relaxed text-xs">
              Independent small electronics &amp; prototyping supplier. Specializing in studio acoustics,
              mechanical keyboard switches, and microcontrollers since 2018.
            </p>
            <div className="pt-1 flex items-center gap-2 text-slate-300">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Certified 100% Genuine Silicon &amp; Components</span>
            </div>
          </div>

          {/* Col 2: Store Policies & Hours */}
          <div className="space-y-3">
            <h4 className="text-white font-semibold text-sm">Store Operations</h4>
            <ul className="space-y-2 text-slate-400">
              <li className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-slate-500" />
                <span>148 Circuit Way, Suite 2B, Boulder CO</span>
              </li>
              <li>Mon – Fri: 08:30 AM – 06:00 PM EST</li>
              <li>Saturday: 09:00 AM – 03:00 PM EST</li>
              <li>Sunday: Closed for bench re-calibration</li>
            </ul>
          </div>

          {/* Col 3: Customer Care & Returns */}
          <div className="space-y-3">
            <h4 className="text-white font-semibold text-sm">Customer Support</h4>
            <ul className="space-y-2 text-slate-400">
              <li className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-slate-500" />
                <span>support@voltix-hardware.com</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-slate-500" />
                <span>+1 (800) 865-8499</span>
              </li>
              <li>Warranty RMA Claim Submission</li>
              <li>B2B Bulk Component Ordering</li>
            </ul>
          </div>

          {/* Col 4: Rural Logistics Portal */}
          <div className="space-y-3 bg-slate-900/60 p-4 rounded-xl border border-slate-800">
            <div className="flex items-center gap-2 text-white font-semibold text-sm">
              <Truck className="w-4 h-4 text-amber-400" />
              <span>Rural Logistics Hub</span>
            </div>
            <p className="text-slate-400 text-[11px] leading-relaxed">
              Are you a regional delivery driver or rural depot operator? Access your low-bandwidth
              field manifest and authentication portal.
            </p>
            <button
              onClick={onOpenLogistics}
              className="w-full py-2 px-3 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs rounded-lg transition-colors cursor-pointer flex items-center justify-center gap-1.5"
            >
              <span>Open Driver / Depot Portal</span>
            </button>
          </div>
        </div>

        {/* Bottom copyright line */}
        <div className="mt-12 pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-400">
          <div>
            &copy; 2026 Voltix Hardware Ltd. All rights reserved. Precision electronics &amp; prototyping.
          </div>
          <div className="flex items-center gap-4">
            <button onClick={onOpenLogistics} className="hover:text-white transition-colors cursor-pointer">
              Rural Logistics UI/UX System
            </button>
            <span aria-hidden="true">&bull;</span>
            <a href="#guarantee" className="hover:text-white transition-colors">Privacy &amp; Terms</a>
            <span aria-hidden="true">&bull;</span>
            <a href="#guarantee" className="hover:text-white transition-colors">Accessibility (WCAG AAA)</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
