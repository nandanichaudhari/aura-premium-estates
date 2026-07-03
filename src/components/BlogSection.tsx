import React, { useState } from 'react';
import { Calendar, Tag, ArrowRight, X, FileText } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Blog } from '../types';

interface BlogSectionProps {
  blogs: Blog[];
}

export default function BlogSection({ blogs }: BlogSectionProps) {
  const [readingBlog, setReadingBlog] = useState<Blog | null>(null);

  return (
    <section id="blogs" className="py-24 bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-[10px] tracking-widest uppercase font-mono text-[#D4AF37] block mb-2 font-bold">
            AURA EDITORIAL
          </span>
          <h2 className="text-3xl md:text-4xl font-sans font-bold text-[#0F2D52] tracking-tight leading-none">
            The Luxury Real Estate Digest
          </h2>
          <div className="w-16 h-1 bg-[#D4AF37] mx-auto mt-6" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {blogs.map((blog, index) => (
            <motion.div
              key={blog.id}
              id={`blog-card-${blog.id}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-3xl overflow-hidden border border-gray-150 hover:border-gray-200 hover:shadow-2xl transition-all duration-300 flex flex-col h-full group cursor-pointer"
              onClick={() => setReadingBlog(blog)}
            >
              {/* Image Frame */}
              <div className="relative aspect-[16/10] overflow-hidden bg-gray-100">
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                />
                <div className="absolute bottom-4 left-4">
                  <span className="px-2.5 py-0.5 text-[9px] font-bold text-white bg-[#0F2D52] uppercase tracking-widest rounded-full border border-white/10 flex items-center gap-1">
                    <Tag className="w-2.5 h-2.5 text-[#D4AF37]" />
                    {blog.category}
                  </span>
                </div>
              </div>

              {/* Card Details */}
              <div className="p-5 flex flex-col flex-grow">
                <span className="text-[10px] text-gray-400 font-mono font-bold uppercase tracking-wider mb-2 block">
                  {blog.date}
                </span>

                <h3 className="font-sans font-extrabold text-base text-gray-950 mb-3 group-hover:text-[#D4AF37] transition-colors leading-snug line-clamp-2">
                  {blog.title}
                </h3>

                <p className="text-xs text-gray-500 font-sans font-light leading-relaxed mb-6 line-clamp-3">
                  {blog.excerpt}
                </p>

                <div className="mt-auto pt-4 border-t border-gray-50 flex items-center justify-between text-xs font-bold text-[#0F2D52] uppercase tracking-wider group-hover:text-[#D4AF37] transition-colors">
                  <span>Read Article</span>
                  <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1.5 transition-transform" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Editorial Reading Modal Overlay */}
      <AnimatePresence>
        {readingBlog && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Dark blur background */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black"
              onClick={() => setReadingBlog(null)}
            />

            {/* Reading Board */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 30 }}
              className="relative w-full max-w-2xl bg-white rounded-3xl overflow-hidden shadow-2xl border border-gray-100 z-10 max-h-[85vh] flex flex-col"
            >
              {/* Header Cover banner */}
              <div className="relative aspect-[16/7] w-full shrink-0">
                <img src={readingBlog.image} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                
                {/* Close Button overlay */}
                <button
                  id="btn-close-blog-modal"
                  onClick={() => setReadingBlog(null)}
                  className="absolute top-4 right-4 p-2 rounded-full bg-black/40 hover:bg-black/60 text-white cursor-pointer shadow-md"
                >
                  <X className="w-4.5 h-4.5" />
                </button>

                <div className="absolute bottom-4 left-6 text-white">
                  <span className="text-[9px] font-bold font-mono uppercase tracking-widest text-amber-400">
                    {readingBlog.category} • {readingBlog.date}
                  </span>
                  <h4 className="font-sans font-bold text-lg sm:text-xl text-white tracking-tight mt-1">
                    {readingBlog.title}
                  </h4>
                </div>
              </div>

              {/* Scrollable Article Text */}
              <div className="p-6 sm:p-8 overflow-y-auto text-sm text-gray-700 font-sans leading-relaxed whitespace-pre-line">
                {readingBlog.content}
              </div>

              {/* Signature Footer */}
              <div className="bg-gray-50 px-6 py-4 border-t border-gray-100 flex justify-between items-center shrink-0">
                <span className="text-[10px] font-mono text-gray-400 font-bold uppercase tracking-widest">
                  Aura Premium Estates Registry
                </span>
                <button
                  id="btn-blog-read-done"
                  onClick={() => setReadingBlog(null)}
                  className="px-4 py-1.5 bg-[#0F2D52] hover:bg-[#1a3a61] text-white text-[11px] uppercase tracking-wider font-bold rounded-lg cursor-pointer"
                >
                  Done Reading
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
