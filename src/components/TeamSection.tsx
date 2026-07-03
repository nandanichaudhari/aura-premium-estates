import React from 'react';
import { Phone, Mail, Award, MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { Agent } from '../types';

interface TeamSectionProps {
  agents: Agent[];
}

export default function TeamSection({ agents }: TeamSectionProps) {
  return (
    <section id="team" className="py-24 bg-gray-50 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-[10px] tracking-widest uppercase font-mono text-[#D4AF37] block mb-2 font-bold">
            LICENSED DISCRETION
          </span>
          <h2 className="text-3xl md:text-4xl font-sans font-bold text-[#0F2D52] tracking-tight leading-none">
            Meet Our Private Advisory Division
          </h2>
          <div className="w-16 h-1 bg-[#D4AF37] mx-auto mt-6" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {agents.map((agent, index) => (
            <motion.div
              key={agent.id}
              id={`agent-card-${agent.id}`}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-3xl border border-gray-150 p-5 shadow-sm hover:shadow-xl hover:border-gray-200 transition-all duration-300 text-center flex flex-col group relative"
            >
              {/* Profile Image Circle */}
              <div className="relative w-28 h-28 mx-auto mb-5 rounded-full overflow-hidden border-2 border-[#D4AF37]/20 group-hover:border-[#D4AF37] transition-colors">
                <img
                  src={agent.image}
                  alt={agent.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Badges */}
              <div className="mb-2">
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider bg-gray-50 text-gray-500 border border-gray-150">
                  <Award className="w-3 h-3 text-[#D4AF37]" />
                  {agent.experience} Experience
                </span>
              </div>

              {/* Name & Title */}
              <h3 className="font-sans font-bold text-base text-[#0F2D52] group-hover:text-[#D4AF37] transition-colors">
                {agent.name}
              </h3>
              <p className="text-[10px] text-gray-400 uppercase tracking-widest font-bold mt-0.5">
                Licensed Estate Broker
              </p>

              {/* Divider */}
              <div className="border-t border-gray-100 my-4" />

              {/* Action Buttons */}
              <div className="space-y-2 mt-auto">
                <a
                  id={`agent-btn-phone-${agent.id}`}
                  href={`tel:${agent.phone}`}
                  className="w-full py-2 rounded-xl bg-gray-50 hover:bg-[#0F2D52]/5 text-[#0F2D52] border border-gray-100 font-sans font-bold text-xs uppercase tracking-wider transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Phone className="w-3.5 h-3.5" />
                  Direct line
                </a>
                
                <a
                  id={`agent-btn-wa-${agent.id}`}
                  href={`https://wa.me/${agent.whatsapp}`}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-sans font-semibold text-xs uppercase tracking-wider transition-colors flex items-center justify-center gap-1.5 cursor-pointer shadow-sm shadow-emerald-500/10"
                >
                  <MessageCircle className="w-3.5 h-3.5 fill-current" />
                  Chat on WhatsApp
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
