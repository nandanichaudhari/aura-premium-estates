import React, { useState, useEffect } from 'react';
import { Award, Users, Landmark, UserCheck } from 'lucide-react';
import { motion } from 'motion/react';

const TRUST_DATA = [
  {
    icon: Award,
    value: 10,
    suffix: '+',
    label: 'Years of Experience',
    desc: 'Setting the premium standard in residential brokerage and luxury client advisory.'
  },
  {
    icon: Users,
    value: 500,
    suffix: '+',
    label: 'Happy Families',
    desc: 'Connecting affluent homeowners and renters to their absolute matching sanctuaries.'
  },
  {
    icon: Landmark,
    value: 1000,
    suffix: '+',
    label: 'Properties Sold',
    desc: 'Seamlessly closing multi-million dollar high-value residential and commercial assets.'
  },
  {
    icon: UserCheck,
    value: 50,
    suffix: '+',
    label: 'Expert Agents',
    desc: 'Elite licensed advisors operating with total transparency, discretion, and accuracy.'
  }
];

export default function TrustSection() {
  const [counts, setCounts] = useState(TRUST_DATA.map(() => 0));

  useEffect(() => {
    const duration = 2000; // 2 seconds animation
    const frames = 50;
    const stepTime = duration / frames;
    let currentFrame = 0;

    const timer = setInterval(() => {
      currentFrame++;
      setCounts(
        TRUST_DATA.map((item) => {
          const progress = currentFrame / frames;
          const currentVal = Math.floor(item.value * progress);
          return currentVal > item.value ? item.value : currentVal;
        })
      );

      if (currentFrame >= frames) {
        clearInterval(timer);
        setCounts(TRUST_DATA.map((item) => item.value));
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, []);

  return (
    <section id="trust-section" className="py-20 bg-[#0F2D52] text-white overflow-hidden relative">
      {/* Visual background accents */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="absolute top-1/4 left-1/3 w-96 h-96 rounded-full border border-white" />
        <div className="absolute bottom-1/3 right-1/4 w-64 h-64 rounded-full border border-white" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[10px] tracking-widest uppercase font-mono text-[#D4AF37] block mb-2 font-bold">
            TRUSTED COMPLIANCE
          </span>
          <h2 className="text-3xl md:text-4xl font-sans font-bold text-white tracking-tight leading-none">
            An Institutional Legacy Built on Trust
          </h2>
          <div className="w-16 h-1 bg-[#D4AF37] mx-auto mt-6" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10">
          {TRUST_DATA.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={index}
                id={`trust-stat-${index}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center group p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-300"
              >
                <div className="inline-flex p-4 rounded-full bg-[#D4AF37]/10 text-[#D4AF37] mb-6 group-hover:scale-110 transition-transform">
                  <Icon className="w-8 h-8" />
                </div>
                <div className="text-4xl md:text-5xl font-sans font-extrabold tracking-tight text-white mb-2">
                  <span>{counts[index]}</span>
                  <span className="text-[#D4AF37]">{item.suffix}</span>
                </div>
                <h3 className="text-lg font-sans font-semibold text-gray-200 mb-3 uppercase tracking-wider text-[13px]">
                  {item.label}
                </h3>
                <p className="text-sm text-gray-400 font-sans font-light leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
