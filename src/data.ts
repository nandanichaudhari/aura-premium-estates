import { Property, Project, Agent, Testimonial, Blog, FAQItem } from './types';

export const INITIAL_AGENTS: Agent[] = [
  {
    id: 'agent-1',
    name: 'Sarah Jenkins',
    experience: '8+ Years',
    phone: '+1 (555) 234-5678',
    email: 'sarah.j@auraestates.com',
    whatsapp: '15552345678',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&h=400&q=80'
  },
  {
    id: 'agent-2',
    name: 'Marcus Vance',
    experience: '12+ Years',
    phone: '+1 (555) 876-5432',
    email: 'marcus.v@auraestates.com',
    whatsapp: '15558765432',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&h=400&q=80'
  },
  {
    id: 'agent-3',
    name: 'Elena Rostova',
    experience: '6+ Years',
    phone: '+1 (555) 456-7890',
    email: 'elena.r@auraestates.com',
    whatsapp: '15554567890',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&h=400&q=80'
  },
  {
    id: 'agent-4',
    name: 'David Kojo',
    experience: '10+ Years',
    phone: '+1 (555) 901-2345',
    email: 'david.k@auraestates.com',
    whatsapp: '15559012345',
    image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&h=400&q=80'
  }
];

export const INITIAL_PROPERTIES: Property[] = [
  {
    id: 'prop-1',
    name: 'The Obsidian Pavilion',
    price: 3850000,
    location: 'Beverly Hills, Los Angeles',
    area: '5,800 sqft',
    bedrooms: 5,
    bathrooms: 6,
    parking: 3,
    type: 'Luxury Villa',
    status: 'For Sale',
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'This ultra-modern architectural masterpiece floats seamlessly above the city. Framed by massive glass walls and featuring clean minimalist angles, The Obsidian Pavilion combines raw structural materials with exquisite custom finishes, an infinity pool, smart automated systems, and a fully equipped private wellness wing.',
    amenities: ['Infinity Pool', 'Home Automation', 'Private Gym', 'Wine Cellar', 'Heated Floors', 'Solar Roof', '24/7 Security Service'],
    featured: true,
    rating: 4.9,
    agentId: 'agent-1',
    nearbyPlaces: [
      { name: 'Beverly Hills Prep School', distance: '1.2 miles', category: 'School' },
      { name: 'Cedars-Sinai Medical', distance: '2.5 miles', category: 'Hospital' },
      { name: 'Rodeo Drive Premium Plaza', distance: '0.8 miles', category: 'Market' },
      { name: 'Wilshire Metro Station', distance: '1.7 miles', category: 'Metro' },
      { name: 'LAX Airport', distance: '14.5 miles', category: 'Airport' }
    ]
  },
  {
    id: 'prop-2',
    name: 'Lumiere Heights Penthouse',
    price: 1850000,
    location: 'Tribeca, New York City',
    area: '2,450 sqft',
    bedrooms: 3,
    bathrooms: 3,
    parking: 1,
    type: 'Apartment',
    status: 'For Sale',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Located in the historic heart of Tribeca, this exquisite corner penthouse enjoys 360-degree city skylines and river views. Boasting soaring 14ft ceilings, custom black walnut cabinetry, Calacatta gold marble countertops, and private elevator entry opening directly onto a manicured rooftop terrace.',
    amenities: ['Private Rooftop Terrace', 'Concierge Service', 'Private Elevator', 'Marble Finishes', 'Double Glazed Windows'],
    featured: true,
    rating: 4.8,
    agentId: 'agent-2',
    nearbyPlaces: [
      { name: 'The Tribeca Academy', distance: '0.4 miles', category: 'School' },
      { name: 'Downtown Wellness Hospital', distance: '0.9 miles', category: 'Hospital' },
      { name: 'Whole Foods Market', distance: '0.2 miles', category: 'Market' },
      { name: 'Franklin St Subway', distance: '0.1 miles', category: 'Metro' },
      { name: 'JFK Airport', distance: '16.2 miles', category: 'Airport' }
    ]
  },
  {
    id: 'prop-3',
    name: 'Aether HQ Office Space',
    price: 6500, // For Rent (monthly)
    location: 'SOMA Tech District, San Francisco',
    area: '4,200 sqft',
    bedrooms: 0,
    bathrooms: 4,
    parking: 4,
    type: 'Office Space',
    status: 'For Rent',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'State-of-the-art office spaces engineered for hybrid work excellence. Centered around a beautiful light-filled open-plan central zone, it features integrated smart boardrooms, privacy phone booths, a robust fiber optic ring backbone, and fully appointed custom galley kitchen.',
    amenities: ['Fiber Internet', 'Smart Boardrooms', 'Galley Kitchen', 'Electric Vehicle Chargers', 'Access Control', 'HVAC Air Purification'],
    featured: true,
    rating: 4.7,
    agentId: 'agent-3',
    nearbyPlaces: [
      { name: 'UC San Francisco', distance: '1.5 miles', category: 'School' },
      { name: 'Sutter Health Medical Center', distance: '1.2 miles', category: 'Hospital' },
      { name: 'Ferry Building Artisan Market', distance: '0.7 miles', category: 'Market' },
      { name: 'Montgomery BART Station', distance: '0.3 miles', category: 'Metro' },
      { name: 'SFO Airport', distance: '13.1 miles', category: 'Airport' }
    ]
  },
  {
    id: 'prop-4',
    name: 'Whispering Pines Estate Plot',
    price: 980000,
    location: 'Aspen Highlands, Colorado',
    area: '2.5 Acres',
    bedrooms: 0,
    bathrooms: 0,
    parking: 0,
    type: 'Plot',
    status: 'For Sale',
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Build your customized dream retreat on this premium residential land parcel located in Aspen. This lot offers unmatched slope-side alpine views, towering pine forests, fully engineered infrastructure Hookups, and direct gated access to private skiing trails.',
    amenities: ['Ski-in / Ski-out', 'Mountain Views', 'Water Hookups Connected', 'Electricity Connected', 'Gated Community Access'],
    featured: false,
    rating: 4.9,
    agentId: 'agent-4',
    nearbyPlaces: [
      { name: 'Aspen Elementary School', distance: '3.1 miles', category: 'School' },
      { name: 'Aspen Valley Hospital', distance: '4.2 miles', category: 'Hospital' },
      { name: 'Aspen Town Center', distance: '2.8 miles', category: 'Market' },
      { name: 'Aspen Snowmass Gondola', distance: '0.5 miles', category: 'Metro' },
      { name: 'Aspen Pitkin County Airport', distance: '5.6 miles', category: 'Airport' }
    ]
  },
  {
    id: 'prop-5',
    name: 'The Glass Pavilion Villa',
    price: 4200000,
    location: 'Malibu Coastline, California',
    area: '6,200 sqft',
    bedrooms: 4,
    bathrooms: 5,
    parking: 4,
    type: 'Luxury Villa',
    status: 'For Sale',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'An architectural tribute to glass and water. Featuring cantilevered glass volumes jutting directly over the Pacific Ocean waves. Complete with a 75-foot custom heated lap pool, ocean-facing glass gymnasium, private cinema, and dedicated access down to a secluded white sand beach.',
    amenities: ['Direct Beach Access', '75ft Heated Pool', 'Private Cinema', 'Glass Gym', 'Home Automation', 'Wine Tasting Salon'],
    featured: true,
    rating: 4.95,
    agentId: 'agent-1',
    nearbyPlaces: [
      { name: 'Malibu High School', distance: '2.3 miles', category: 'School' },
      { name: 'Malibu Coast Hospital Center', distance: '3.8 miles', category: 'Hospital' },
      { name: 'Trancas Country Market', distance: '1.5 miles', category: 'Market' },
      { name: 'Santa Monica Light Rail', distance: '12.0 miles', category: 'Metro' },
      { name: 'LAX Airport', distance: '26.0 miles', category: 'Airport' }
    ]
  },
  {
    id: 'prop-6',
    name: 'Belvedere Heights Mansion',
    price: 5400000,
    location: 'Bel Air, Los Angeles',
    area: '8,500 sqft',
    bedrooms: 6,
    bathrooms: 8,
    parking: 6,
    type: 'Luxury Villa',
    status: 'For Sale',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Perched majestically in the exclusive gates of Bel Air, this estate represents the peak of custom residential luxury. Fully styled with white marble flooring, hand-laid cedar detailing, fully automated high-end chef kitchen, cascading water features, and a breathtaking 270-degree view of the city basin.',
    amenities: ['Cascading Waterfalls', 'Chef Kitchen', 'Tesla Backup Walls', 'Infinity Pool', 'Staff Quarters', 'Gated Driveway'],
    featured: true,
    rating: 5.0,
    agentId: 'agent-2',
    nearbyPlaces: [
      { name: 'Bel Air Prep', distance: '0.8 miles', category: 'School' },
      { name: 'UCLA Medical Center', distance: '2.1 miles', category: 'Hospital' },
      { name: 'Westwood Premium Village', distance: '1.9 miles', category: 'Market' },
      { name: 'Westwood Metro Link', distance: '2.3 miles', category: 'Metro' },
      { name: 'LAX Airport', distance: '13.8 miles', category: 'Airport' }
    ]
  },
  {
    id: 'prop-7',
    name: 'Cascade Woods Farmhouse',
    price: 1250000,
    location: 'Napa Valley, California',
    area: '4,100 sqft',
    bedrooms: 4,
    bathrooms: 4.5,
    parking: 2,
    type: 'Farm House',
    status: 'For Sale',
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'A charming Napa Valley estate surrounded by award-winning private vineyards. It features a stunning modern layout, high vaulted timber-beam ceilings, an outdoor wood-fired kitchen, a heated swimming pool, and an underground private wine storage room.',
    amenities: ['Private Vineyard', 'Heated Pool', 'Wine Cellar', 'Vaulted Ceilings', 'Outdoor Kitchen'],
    featured: false,
    rating: 4.6,
    agentId: 'agent-3',
    nearbyPlaces: [
      { name: 'St. Helena Academy', distance: '2.5 miles', category: 'School' },
      { name: 'Napa General Hospital', distance: '5.2 miles', category: 'Hospital' },
      { name: 'Oxbow Public Market', distance: '3.0 miles', category: 'Market' },
      { name: 'Napa Valley Shuttle Station', distance: '2.1 miles', category: 'Metro' },
      { name: 'Oakland International Airport', distance: '52.0 miles', category: 'Airport' }
    ]
  },
  {
    id: 'prop-8',
    name: 'The Meridian Retail Shop',
    price: 3500, // For Rent
    location: 'SoHo Design Quarter, New York',
    area: '1,500 sqft',
    bedrooms: 0,
    bathrooms: 1,
    parking: 1,
    type: 'Commercial Shop',
    status: 'For Rent',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'A beautifully styled high-exposure retail storefront in SoHo with soaring cast-iron glass facades, polished terrazzo flooring, integrated museum-grade track spotlights, and high-efficiency mechanical air-circulation systems.',
    amenities: ['Cast-Iron Facade', 'Terrazzo Flooring', 'Track Lighting', 'Storage Room', 'HVAC System'],
    featured: false,
    rating: 4.75,
    agentId: 'agent-4',
    nearbyPlaces: [
      { name: 'NYU Stern', distance: '0.6 miles', category: 'School' },
      { name: 'Lower Manhattan Urgent Care', distance: '0.4 miles', category: 'Hospital' },
      { name: 'SoHo Design Outlets', distance: '0.1 miles', category: 'Market' },
      { name: 'Prince St Subway Station', distance: '0.1 miles', category: 'Metro' },
      { name: 'LaGuardia Airport', distance: '9.2 miles', category: 'Airport' }
    ]
  }
];

export const INITIAL_PROJECTS: Project[] = [
  {
    id: 'project-1',
    name: 'Aura One Residences',
    builderName: 'Aura Premium Developments',
    startingPrice: 1200000,
    possessionDate: 'December 2027',
    location: 'Downtown Core, Seattle',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80',
    amenities: ['Skyline Skydeck', 'Infinite Rooftop Pool', 'Concierge Service', 'Private Screening Room', 'State-of-the-Art Spa'],
    description: 'A iconic high-rise project designed by award-winning architects. Each apartment offers continuous floor-to-ceiling city skyline views and contains carbon-filtered custom HVAC ventilation systems.'
  },
  {
    id: 'project-2',
    name: 'Solis Coastal Villas',
    builderName: 'Vertex Luxury Homes',
    startingPrice: 2900000,
    possessionDate: 'Ready to Move In',
    location: 'Laguna Beach, California',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    amenities: ['Private Beach Cove', 'Geothermal Climate Control', 'Yacht Dockage', 'Automated Security Gates', 'Butler Quarters'],
    description: 'An elite gated cluster of twelve custom coastal residences. Solis blends modern Scandinavian warm minimalism with Californian seaside luxury.'
  }
];

export const INITIAL_TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    name: 'Alastair Kingsley',
    role: 'Managing Partner, Kingsley Equity',
    rating: 5,
    review: 'Aura Estates sets an entirely new baseline for premium real estate services. Their transaction was handled with impeccable confidentiality and structural detail, and we acquired our stunning Tribeca Penthouse with total ease.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80'
  },
  {
    id: 'test-2',
    name: 'Dr. Evelyn Martinez',
    role: 'Chief of Cardiology, Valley Health',
    rating: 5,
    review: 'The virtual tours and clear detail saved me endless hours of physical exploration. Their site visit assistance program was top-tier, and our custom villa acquisition in Malibu was fully supported by their exceptional legal and banking team.',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&h=150&q=80'
  },
  {
    id: 'test-3',
    name: 'Siddharth Mehta',
    role: 'Founder, CloudCore Labs',
    rating: 5,
    review: 'Finding our commercial tech hub in SOMA was stress-free. Lowest brokerages, immediate loan assistance approvals within 48 hours, and 100% legal clearance validation. Highly recommend Elena and the team!',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&h=150&q=80'
  }
];

export const INITIAL_BLOGS: Blog[] = [
  {
    id: 'blog-1',
    title: 'Modern Architecture Trends in High-End Residential Designs',
    category: 'Home Decoration',
    date: 'June 28, 2026',
    excerpt: 'Explore how warm minimalism, floor-to-ceiling glass pavilions, and carbon-neutral smart materials are reshaping luxury homes.',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80',
    content: 'Luxury residential design is undergoing a structural paradigm shift. No longer is high-end design defined by gilded columns and overly ornate interiors. Instead, contemporary luxury resides in clean lines, spaciousness, architectural honesty, and an immersive connection to the natural landscape.\n\nKey pillars of this modern trend include:\n1. **Integrated Glass Architecture:** Large structural panes that blur the boundary between indoor spaces and the horizon.\n2. **Honest, Raw Materials:** Unpolished concrete, raw slate, and warm, textured timbers that bring tactile quality back into modern minimalist rooms.\n3. **Decentralized Layouts:** Creating private courtyard gardens, sliding modular partitions, and outdoor kitchens that shift primary living spaces into open-air gardens.'
  },
  {
    id: 'blog-2',
    title: 'The Smart Investor: Navigating Luxury Estate Appreciations',
    category: 'Investment Tips',
    date: 'May 14, 2026',
    excerpt: 'An institutional breakdown of demographic movements, yield ratios, and interest indices for high-value properties.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=600&q=80',
    content: 'High-value real estate has historically acted as a reliable buffer against macro-economic volatility. However, achieving maximum appreciation in today\'s dynamic environment requires a strategic, analytical lens.\n\nImportant factors to watch closely:\n- **Location Scarcity Indicators:** Focus on coastlines and historic urban centers with heavy zoning restrictions.\n- **Tech-Infrastructure Integration:** Communities featuring private green grids, fiber connectivity, and high-efficiency heat exchangers are retaining higher values.\n- **Sustainability Certifications:** Low-carbon properties enjoy significantly better long-term appraisal margins.'
  },
  {
    id: 'blog-3',
    title: 'Understanding Legal Clearances & Title Registrations',
    category: 'Buying Guide',
    date: 'April 02, 2026',
    excerpt: 'A comprehensive legal guide outlining title search protocols, escrow conditions, and absolute registration processes.',
    image: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=600&q=80',
    content: 'Acquiring a luxury property requires rigorous verification to protect your equity. From checking public land record histories to validating developer permits, understanding the legal process prevents unforeseen liabilities.\n\nOur legal experts recommend securing:\n1. **Title Clearance Certificates:** A detailed title search tracing ownership history back at least 30 years.\n2. **Encumbrance Check:** Verifying that the property is completely free from outstanding bank claims or legal disputes.\n3. **Occupancy Certificate (OC):** Ensuring the builder holds legal building completions approved by local municipal authorities.'
  }
];

export const INITIAL_FAQS: FAQItem[] = [
  {
    id: 'faq-1',
    question: 'How do I initiate the premium buying process with Aura Estates?',
    answer: 'The buying process begins with a private consultation where we map your aesthetic preferences and investment criteria. We then curated off-market listings, schedule private site visits, and coordinate legal title clearances and banking approvals all under one umbrella.'
  },
  {
    id: 'faq-2',
    question: 'What are the required legal documents for real estate registrations?',
    answer: 'Typically, you will need verified Government ID cards, Tax registration documents (PAN/SSN), pre-approved loan sanctions (if financing), the title deed draft, encumbrance history certificates, and stamp duty payments. Our legal assistance team handles 100% of this paperwork for you.'
  },
  {
    id: 'faq-3',
    question: 'How does your loan assistance program coordinate lowest interest rates?',
    answer: 'We have exclusive partnerships with top national and private banks. Our in-house loan advisors submit your files directly to regional credit divisions, bypassing standard retail queues to unlock custom premium rates and fast 48-hour approvals.'
  },
  {
    id: 'faq-4',
    question: 'What brokerage percentages apply to luxury purchases and rentals?',
    answer: 'We operate under a transparent lowest-brokerage policy. For sales, our standard transaction fee is competitive and depends on whether the property is exclusive. For rentals, it represents a fractional monthly rate with zero hidden costs, detailed upfront.'
  },
  {
    id: 'faq-5',
    question: 'Are all property listings on your platform verified for quality?',
    answer: 'Yes, 100%. Every single home, plot, or commercial space on Aura Estates undergoes a physical 50-point inspection by certified surveyors, a legal title audit by our compliance team, and absolute price validation against local district sales data.'
  }
];

export const PARTNER_BANKS = [
  { name: 'Chase Luxury Finance', logo: '🏦 Chase' },
  { name: 'HSBC Private Bank', logo: '🏛️ HSBC' },
  { name: 'Wells Fargo Prime', logo: '💳 Wells Fargo' },
  { name: 'Citi Wealth Management', logo: '📉 Citi' },
  { name: 'Goldman Sachs Trust', logo: '💎 Goldman' }
];
