export interface Property {
  id: string;
  name: string;
  price: number;
  location: string;
  area: string; // e.g., "3,500 sqft"
  bedrooms: number;
  bathrooms: number;
  parking: number;
  type: 'Luxury Villa' | 'Apartment' | 'Independent House' | 'Commercial Shop' | 'Office Space' | 'Plot' | 'Farm House' | 'Industrial Property';
  status: 'For Sale' | 'For Rent';
  image: string;
  gallery: string[];
  description: string;
  amenities: string[];
  featured: boolean;
  builderName?: string;
  possessionDate?: string;
  virtualTourUrl?: string; // or dynamic mock
  videoUrl?: string; // or dynamic mock
  floorPlanUrl?: string; // or dynamic mock
  rating?: number;
  agentId: string;
  nearbyPlaces: NearbyPlace[];
}

export interface NearbyPlace {
  name: string;
  distance: string;
  category: 'School' | 'Hospital' | 'Market' | 'Metro' | 'Airport';
}

export interface Project {
  id: string;
  name: string;
  builderName: string;
  startingPrice: number;
  possessionDate: string;
  location: string;
  image: string;
  amenities: string[];
  description: string;
}

export interface Agent {
  id: string;
  name: string;
  experience: string;
  phone: string;
  email: string;
  image: string;
  whatsapp: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  rating: number;
  review: string;
  image: string;
}

export interface Blog {
  id: string;
  title: string;
  category: 'Buying Guide' | 'Investment Tips' | 'Property News' | 'Home Decoration' | 'Market Trends';
  date: string;
  excerpt: string;
  image: string;
  content: string;
}

export interface Lead {
  id: string;
  name: string;
  phone: string;
  email: string;
  city: string;
  requirement: string;
  message: string;
  date: string;
  status: 'New' | 'Contacted' | 'Closed';
  propertyId?: string; // if related to a property
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface SearchFilter {
  location: string;
  propertyType: string;
  budgetMin: number;
  budgetMax: number;
  bedrooms: string; // "Any", "1", "2", "3", "4+"
  bathrooms: string; // "Any", "1", "2", "3+"
  areaMin: number;
  areaMax: number;
  purpose: 'Buy' | 'Rent' | 'Any';
}
