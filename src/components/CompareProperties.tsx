import React from 'react';
import { X, CheckCircle, HelpCircle, Eye, Calendar, PlusCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { Property } from '../types';

interface ComparePropertiesProps {
  properties: Property[];
  onRemove: (id: string) => void;
  onViewDetails: (id: string) => void;
  onBookVisit: (property: Property) => void;
  onBackToHome: () => void;
}

export default function CompareProperties({
  properties,
  onRemove,
  onViewDetails,
  onBookVisit,
  onBackToHome
}: ComparePropertiesProps) {
  const formatPrice = (price: number, status: string) => {
    const formatted = new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0
    }).format(price);
    return status === 'For Rent' ? `${formatted}/mo` : formatted;
  };

  // Get all unique amenities across all properties
  const allAmenities = Array.from(
    new Set(properties.flatMap((p) => p.amenities))
  ).sort();

  if (properties.length === 0) {
    return (
      <div className="py-24 max-w-4xl mx-auto px-4 text-center">
        <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6 text-gray-300 border border-gray-100">
          <HelpCircle className="w-10 h-10 text-gray-300" />
        </div>
        <h2 className="text-2xl font-sans font-bold text-[#0F2D52] mb-3">
          No Properties Selected for Comparison
        </h2>
        <p className="text-gray-500 max-w-md mx-auto mb-8 font-sans font-light text-sm leading-relaxed">
          Navigate our catalog and click the plus (+) icon on property listings to compare their technical specifications side-by-side.
        </p>
        <button
          id="btn-compare-back-home"
          onClick={onBackToHome}
          className="px-6 py-3 rounded-full bg-[#0F2D52] hover:bg-[#1c3f6a] text-white font-semibold uppercase tracking-wider text-xs transition-colors cursor-pointer"
        >
          Return to Properties
        </button>
      </div>
    );
  }

  return (
    <div className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <span className="text-[10px] tracking-widest uppercase font-mono text-[#D4AF37] block mb-2 font-bold">
          TECHNICAL BENCHMARKS
        </span>
        <h2 className="text-3xl md:text-4xl font-sans font-bold text-[#0F2D52] tracking-tight leading-none">
          Compare Premium Listings
        </h2>
        <div className="w-16 h-1 bg-[#D4AF37] mx-auto mt-6" />
      </div>

      <div className="overflow-x-auto bg-white rounded-3xl border border-gray-100 shadow-xl p-4 sm:p-6 lg:p-8">
        <div className="min-w-[800px]">
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b border-gray-100">
                {/* Specs label column */}
                <th className="w-1/4 pb-6 text-left font-sans text-xs font-bold text-gray-400 uppercase tracking-widest">
                  Specifications
                </th>
                
                {/* Properties list */}
                {properties.map((property) => (
                  <th key={property.id} className="pb-6 px-4 text-left relative">
                    <button
                      id={`btn-remove-compare-${property.id}`}
                      onClick={() => onRemove(property.id)}
                      className="absolute top-0 right-4 p-1 rounded-full bg-red-50 hover:bg-red-100 text-red-500 transition-colors cursor-pointer"
                      title="Remove from comparison"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>

                    <div className="flex gap-3 items-center">
                      <img
                        src={property.image}
                        alt={property.name}
                        className="w-16 h-16 object-cover rounded-lg bg-gray-50"
                      />
                      <div>
                        <h4 className="font-sans font-bold text-sm text-[#0F2D52] line-clamp-1">
                          {property.name}
                        </h4>
                        <span className="text-xs font-mono text-[#D4AF37] font-semibold block mt-0.5">
                          {formatPrice(property.price, property.status)}
                        </span>
                        <span className="inline-block mt-1 text-[9px] uppercase tracking-widest font-bold px-2 py-0.5 bg-gray-50 text-gray-500 rounded-full border border-gray-100">
                          {property.status}
                        </span>
                      </div>
                    </div>
                  </th>
                ))}

                {/* Slot to add another property (max 3) */}
                {properties.length < 3 && (
                  <th className="pb-6 px-4 text-center">
                    <div className="border border-dashed border-gray-200 rounded-2xl p-6 flex flex-col items-center justify-center text-center">
                      <PlusCircle className="w-8 h-8 text-gray-300 mb-2" />
                      <button
                        id="btn-compare-add-more"
                        onClick={onBackToHome}
                        className="text-xs font-semibold uppercase tracking-wider text-[#0F2D52] hover:text-[#D4AF37]"
                      >
                        Add Listing
                      </button>
                    </div>
                  </th>
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-sm">
              {/* Type Row */}
              <tr>
                <td className="py-4 text-xs font-bold uppercase tracking-widest text-gray-400">
                  Property Type
                </td>
                {properties.map((p) => (
                  <td key={p.id} className="py-4 px-4 font-semibold text-gray-700">
                    {p.type}
                  </td>
                ))}
                {properties.length < 3 && <td className="py-4 px-4"></td>}
              </tr>

              {/* Location Row */}
              <tr>
                <td className="py-4 text-xs font-bold uppercase tracking-widest text-gray-400">
                  Location
                </td>
                {properties.map((p) => (
                  <td key={p.id} className="py-4 px-4 text-gray-500 line-clamp-1">
                    {p.location}
                  </td>
                ))}
                {properties.length < 3 && <td className="py-4 px-4"></td>}
              </tr>

              {/* Area Row */}
              <tr>
                <td className="py-4 text-xs font-bold uppercase tracking-widest text-gray-400">
                  Built-up Area
                </td>
                {properties.map((p) => (
                  <td key={p.id} className="py-4 px-4 font-mono font-semibold text-gray-700">
                    {p.area}
                  </td>
                ))}
                {properties.length < 3 && <td className="py-4 px-4"></td>}
              </tr>

              {/* Bedrooms Row */}
              <tr>
                <td className="py-4 text-xs font-bold uppercase tracking-widest text-gray-400">
                  Bedrooms
                </td>
                {properties.map((p) => (
                  <td key={p.id} className="py-4 px-4 text-gray-700 font-bold">
                    {p.bedrooms > 0 ? p.bedrooms : '-'}
                  </td>
                ))}
                {properties.length < 3 && <td className="py-4 px-4"></td>}
              </tr>

              {/* Bathrooms Row */}
              <tr>
                <td className="py-4 text-xs font-bold uppercase tracking-widest text-gray-400">
                  Bathrooms
                </td>
                {properties.map((p) => (
                  <td key={p.id} className="py-4 px-4 text-gray-700 font-bold">
                    {p.bathrooms > 0 ? p.bathrooms : '-'}
                  </td>
                ))}
                {properties.length < 3 && <td className="py-4 px-4"></td>}
              </tr>

              {/* Parking Row */}
              <tr>
                <td className="py-4 text-xs font-bold uppercase tracking-widest text-gray-400">
                  Parking Slots
                </td>
                {properties.map((p) => (
                  <td key={p.id} className="py-4 px-4 text-gray-700 font-bold">
                    {p.parking > 0 ? p.parking : '-'}
                  </td>
                ))}
                {properties.length < 3 && <td className="py-4 px-4"></td>}
              </tr>

              {/* Rating Row */}
              <tr>
                <td className="py-4 text-xs font-bold uppercase tracking-widest text-gray-400">
                  Rating
                </td>
                {properties.map((p) => (
                  <td key={p.id} className="py-4 px-4">
                    {p.rating ? (
                      <span className="text-xs px-2 py-0.5 bg-amber-50 text-amber-700 rounded font-bold">
                        ★ {p.rating}
                      </span>
                    ) : (
                      <span className="text-gray-400">-</span>
                    )}
                  </td>
                ))}
                {properties.length < 3 && <td className="py-4 px-4"></td>}
              </tr>

              {/* Amenities Rows Title */}
              <tr className="bg-gray-50/50">
                <td colSpan={properties.length + (properties.length < 3 ? 2 : 1)} className="py-3 px-2 text-xs font-extrabold text-[#0F2D52] uppercase tracking-wider">
                  Amenities Breakdown
                </td>
              </tr>

              {/* Dynamic Amenities Rows */}
              {allAmenities.map((amenity) => (
                <tr key={amenity}>
                  <td className="py-3 text-xs text-gray-500 font-medium">
                    {amenity}
                  </td>
                  {properties.map((p) => {
                    const hasAmenity = p.amenities.includes(amenity);
                    return (
                      <td key={p.id} className="py-3 px-4">
                        {hasAmenity ? (
                          <span className="flex items-center text-emerald-600 font-medium text-xs gap-1">
                            <CheckCircle className="w-4 h-4 text-emerald-500" />
                            Included
                          </span>
                        ) : (
                          <span className="text-gray-300 text-xs">-</span>
                        )}
                      </td>
                    );
                  })}
                  {properties.length < 3 && <td className="py-3 px-4"></td>}
                </tr>
              ))}

              {/* Actions Row */}
              <tr>
                <td className="py-6 text-xs font-bold uppercase tracking-widest text-gray-400">
                  Actions
                </td>
                {properties.map((p) => (
                  <td key={p.id} className="py-6 px-4">
                    <div className="flex flex-col gap-2">
                      <button
                        id={`btn-compare-view-${p.id}`}
                        onClick={() => onViewDetails(p.id)}
                        className="py-2 text-center rounded bg-[#0F2D52] hover:bg-[#1a3d66] text-white text-xs font-semibold uppercase tracking-wider cursor-pointer transition-colors flex items-center justify-center gap-1.5"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        Details
                      </button>
                      <button
                        id={`btn-compare-book-${p.id}`}
                        onClick={() => onBookVisit(p)}
                        className="py-2 text-center rounded bg-[#D4AF37] hover:bg-[#c29e2e] text-white text-xs font-semibold uppercase tracking-wider cursor-pointer transition-colors flex items-center justify-center gap-1.5"
                      >
                        <Calendar className="w-3.5 h-3.5" />
                        Book Visit
                      </button>
                    </div>
                  </td>
                ))}
                {properties.length < 3 && <td className="py-6 px-4"></td>}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
