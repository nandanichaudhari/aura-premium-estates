import React from 'react';
import { Home, Building2, Store, Briefcase, Landmark, Shrub, Tractor, Warehouse } from 'lucide-react';
import { motion } from 'motion/react';

const CATEGORIES = [
  { name: 'Luxury Villas', icon: Home, count: '12 Listings', image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=400&q=80', filterType: 'Luxury Villa' },
  { name: 'Apartments', icon: Building2, count: '18 Listings', image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=400&q=80', filterType: 'Apartment' },
  { name: 'Independent Houses', icon: Landmark, count: '8 Listings', image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=400&q=80', filterType: 'Independent House' },
  { name: 'Commercial Shops', icon: Store, count: '6 Listings', image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=400&q=80', filterType: 'Commercial Shop' },
  { name: 'Office Spaces', icon: Briefcase, count: '10 Listings', image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=400&q=80', filterType: 'Office Space' },
  { name: 'Plots', icon: Shrub, count: '14 Listings', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=400&q=80', filterType: 'Plot' },
  { name: 'Farm Houses', icon: Tractor, count: '4 Listings', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=400&q=80', filterType: 'Farm House' },
  { name: 'Industrial Property', icon: Warehouse, count: '5 Listings', image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=400&q=80', filterType: 'Industrial Property' }
];

interface PropertyCategoriesProps {
  onSelectCategory: (category: string) => void;
}

export default function PropertyCategories({ onSelectCategory }: PropertyCategoriesProps) {
  const handleCategoryClick = (categoryType: string) => {
    onSelectCategory(categoryType);
    setTimeout(() => {
      const el = document.getElementById('properties');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 100);
  };

  return (
    <section id="categories" className="py-24 bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[10px] tracking-widest uppercase font-mono text-[#D4AF37] block mb-2 font-bold">
            DIVERSE PORTFOLIOS
          </span>
          <h2 className="text-3xl md:text-4xl font-sans font-bold text-[#0F2D52] tracking-tight leading-none">
            Browse Luxury Portfolios by Category
          </h2>
          <div className="w-16 h-1 bg-[#D4AF37] mx-auto mt-6" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {CATEGORIES.map((cat, index) => {
            const Icon = cat.icon;
            return (
              <motion.div
                key={index}
                id={`category-card-${index}`}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                onClick={() => handleCategoryClick(cat.filterType)}
                className="group relative h-48 rounded-2xl overflow-hidden cursor-pointer shadow-sm hover:shadow-xl border border-gray-100 transition-all duration-300"
              >
                {/* Background Cover Zoom */}
                <div
                  className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-500"
                  style={{ backgroundImage: `url(${cat.image})` }}
                />
                
                {/* Gradient tint */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/10 transition-opacity" />

                {/* Content Overlay */}
                <div className="absolute inset-0 p-5 flex flex-col justify-between text-white z-10">
                  <span className="p-2.5 rounded-lg bg-white/10 backdrop-blur-md w-max border border-white/10 group-hover:bg-[#D4AF37] group-hover:border-[#D4AF37] transition-all">
                    <Icon className="w-5 h-5" />
                  </span>
                  
                  <div>
                    <h3 className="font-sans font-extrabold text-base tracking-tight mb-1 group-hover:text-[#D4AF37] transition-colors leading-none">
                      {cat.name}
                    </h3>
                    <span className="text-[10px] uppercase font-bold tracking-widest font-mono text-gray-300">
                      {cat.count}
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
