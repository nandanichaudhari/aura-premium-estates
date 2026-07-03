import React, { useState } from 'react';
import { HelpCircle, ChevronDown, ChevronUp, Search } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { FAQItem } from '../types';

interface FAQSectionProps {
  faqs: FAQItem[];
}

export default function FAQSection({ faqs }: FAQSectionProps) {
  const [openIndex, setOpenIndex] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const toggleAccordion = (id: string) => {
    setOpenIndex(openIndex === id ? null : id);
  };

  const filteredFaqs = faqs.filter(
    (item) =>
      item.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.answer.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <section id="faq" className="py-24 bg-white border-t border-gray-100">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[10px] tracking-widest uppercase font-mono text-[#D4AF37] block mb-2 font-bold">
            CLIENT RESOURCES
          </span>
          <h2 className="text-3xl md:text-4xl font-sans font-bold text-[#0F2D52] tracking-tight leading-none">
            Frequently Asked Queries
          </h2>
          <div className="w-16 h-1 bg-[#D4AF37] mx-auto mt-6 mb-10" />

          {/* Quick FAQ search bar */}
          <div className="relative max-w-md mx-auto">
            <input
              id="faq-search"
              type="text"
              placeholder="Search compliance or registrations..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-gray-50 text-xs py-3 pl-10 pr-4 rounded-full border border-gray-100 focus:bg-white focus:border-[#0F2D52] outline-none transition-all shadow-sm"
            />
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          </div>
        </div>

        {filteredFaqs.length === 0 ? (
          <p className="text-center text-xs text-gray-400 py-10 font-sans font-light">
            No matching FAQ items found for your search term.
          </p>
        ) : (
          <div className="space-y-4">
            {filteredFaqs.map((item) => {
              const isOpen = openIndex === item.id;
              return (
                <div
                  key={item.id}
                  id={`faq-item-${item.id}`}
                  className="bg-gray-50 hover:bg-gray-100/50 rounded-2xl border border-gray-100 overflow-hidden transition-all duration-200"
                >
                  <button
                    id={`faq-btn-${item.id}`}
                    onClick={() => toggleAccordion(item.id)}
                    className="w-full py-5 px-6 text-left flex justify-between items-center cursor-pointer select-none"
                  >
                    <span className="font-sans font-bold text-sm sm:text-base text-[#0F2D52] pr-4">
                      {item.question}
                    </span>
                    <span className="p-1 rounded-full bg-white text-[#0F2D52] border border-gray-100 shrink-0">
                      {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25 }}
                        className="border-t border-gray-200/50 bg-white"
                      >
                        <div className="p-6 text-xs sm:text-sm text-gray-500 font-sans font-light leading-relaxed whitespace-pre-line">
                          {item.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
