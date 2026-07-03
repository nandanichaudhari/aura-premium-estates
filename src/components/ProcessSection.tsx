import React from 'react';
import { Compass, Search, Calendar, FileCheck, Landmark, Key, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Consultation',
    icon: Compass,
    desc: 'Meet our premium client advisory team to map out your structural, stylistic, and location requirements.'
  },
  {
    step: '02',
    title: 'Selection',
    icon: Search,
    desc: 'Access curated off-market portfolios and premium listings specifically optimized for your goals.'
  },
  {
    step: '03',
    title: 'Site Visit',
    icon: Calendar,
    desc: 'Enjoy fully assisted private physical tours or immersive interactive virtual walkthroughs.'
  },
  {
    step: '04',
    title: 'Documentation',
    icon: FileCheck,
    desc: 'Our in-house legal counsel handles title clearance audits, escrow conditions, and absolute disclosures.'
  },
  {
    step: '05',
    title: 'Registration',
    icon: Landmark,
    desc: 'Coordinate fast-track partner bank loan sanctions and register titles at local registrar chambers.'
  },
  {
    step: '06',
    title: 'Move In',
    icon: Key,
    desc: 'Obtain absolute possession certificates, custom keys, and move into your customized luxury sanctuary.'
  }
];

export default function ProcessSection() {
  return (
    <section id="process" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-[10px] tracking-widest uppercase font-mono text-[#D4AF37] block mb-2 font-bold">
            OUR TRANSACTION FLOW
          </span>
          <h2 className="text-3xl md:text-4xl font-sans font-bold text-[#0F2D52] tracking-tight leading-none">
            The Six Steps to Absolute Possession
          </h2>
          <div className="w-16 h-1 bg-[#D4AF37] mx-auto mt-6" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-6 relative">
          {PROCESS_STEPS.map((stepItem, index) => {
            const Icon = stepItem.icon;
            return (
              <motion.div
                key={index}
                id={`process-step-${index}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative bg-gray-50 border border-gray-100 p-5 rounded-2xl flex flex-col items-center text-center group hover:bg-[#0F2D52] hover:border-[#0F2D52] hover:shadow-xl transition-all duration-350"
              >
                {/* Arrow indicator between steps for desktop */}
                {index < 5 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4.5 -translate-y-1/2 z-10 text-[#D4AF37] opacity-60">
                    <ArrowRight className="w-5 h-5 animate-pulse" />
                  </div>
                )}

                <span className="text-[10px] font-mono font-extrabold text-[#D4AF37] block mb-2 group-hover:text-white transition-colors">
                  STEP {stepItem.step}
                </span>
                
                <div className="p-3.5 bg-[#D4AF37]/10 text-[#D4AF37] rounded-full mb-4 group-hover:bg-white/10 group-hover:text-white transition-all">
                  <Icon className="w-6 h-6" />
                </div>

                <h3 className="text-sm font-sans font-bold text-gray-900 group-hover:text-white transition-colors mb-2 uppercase tracking-wide">
                  {stepItem.title}
                </h3>

                <p className="text-[11px] text-gray-500 font-sans font-light leading-relaxed group-hover:text-gray-300 transition-colors">
                  {stepItem.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
