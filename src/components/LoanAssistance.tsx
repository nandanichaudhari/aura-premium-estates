import React from 'react';
import { Landmark, ArrowRight, ShieldCheck, Clock, Percent, BadgePercent } from 'lucide-react';
import { motion } from 'motion/react';
import { PARTNER_BANKS } from '../data';

interface LoanAssistanceProps {
  onOpenConsultationModal: () => void;
}

export default function LoanAssistance({ onOpenConsultationModal }: LoanAssistanceProps) {
  return (
    <section id="loan-assistance" className="py-20 bg-gray-50 overflow-hidden relative border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Block: Content */}
          <div className="space-y-6">
            <span className="text-[10px] tracking-widest uppercase font-mono text-[#D4AF37] block mb-2 font-bold">
              FINANCIAL ARCHITECTURE
            </span>
            <h2 className="text-3xl md:text-4xl font-sans font-bold text-[#0F2D52] tracking-tight leading-none">
              Exclusive Capital & Home Loan Assistance
            </h2>
            <p className="text-sm text-gray-500 font-sans font-light leading-relaxed">
              Our in-house private banking department acts as your dedicated advocate, securing custom institutional rates, waived processing overhead, and fast tracked sanctions in under 48 hours.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
              <div className="p-4 bg-white rounded-2xl border border-gray-100 shadow-sm flex flex-col items-center text-center">
                <Percent className="w-6 h-6 text-[#D4AF37] mb-2" />
                <span className="text-xs font-bold text-gray-900 uppercase tracking-wide">Lowest Interest</span>
                <span className="text-[10px] text-gray-400 mt-1">Starting from 5.4% p.a.</span>
              </div>

              <div className="p-4 bg-white rounded-2xl border border-gray-100 shadow-sm flex flex-col items-center text-center">
                <Clock className="w-6 h-6 text-[#D4AF37] mb-2" />
                <span className="text-xs font-bold text-gray-900 uppercase tracking-wide">Quick Approval</span>
                <span className="text-[10px] text-gray-400 mt-1">Sanction files in 48 hours</span>
              </div>

              <div className="p-4 bg-white rounded-2xl border border-gray-100 shadow-sm flex flex-col items-center text-center">
                <BadgePercent className="w-6 h-6 text-[#D4AF37] mb-2" />
                <span className="text-xs font-bold text-gray-900 uppercase tracking-wide">Easy EMI</span>
                <span className="text-[10px] text-gray-400 mt-1">Up to 40-year flexibility</span>
              </div>
            </div>

            <button
              id="btn-loan-apply"
              onClick={onOpenConsultationModal}
              className="mt-6 flex items-center gap-2 py-3 px-6 rounded-full bg-[#0F2D52] hover:bg-[#153e70] text-white font-semibold text-xs uppercase tracking-wider transition-all shadow-md cursor-pointer"
            >
              Apply For Finance Support
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Right Block: Partner Bank Cards */}
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-100 shadow-xl space-y-6">
            <h3 className="text-xs font-extrabold uppercase tracking-widest text-[#0F2D52] mb-1 flex items-center gap-1">
              <Landmark className="w-4 h-4 text-[#D4AF37]" />
              Partner Private Banks
            </h3>
            <p className="text-xs text-gray-400 font-sans font-light leading-relaxed">
              Bypass retail processing lines. Direct underwriting integrations with top global financiers.
            </p>

            <div className="grid grid-cols-2 gap-4">
              {PARTNER_BANKS.map((bank, index) => (
                <div key={index} className="p-4 rounded-xl border border-gray-100 bg-gray-50 flex items-center justify-center font-sans font-bold text-sm text-gray-700 select-none shadow-sm hover:scale-102 hover:bg-white hover:shadow-md transition-all">
                  {bank.logo}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
