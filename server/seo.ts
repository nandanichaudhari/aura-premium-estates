import { Property } from '../src/types';

export function generateSitemapXML(properties: Property[], appUrl: string): string {
  const rootUrl = appUrl || 'https://elysianestates.com';
  
  const propertyUrls = properties.map(p => `
    <url>
      <loc>${rootUrl}/?view=property-details&amp;id=${p.id}</loc>
      <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
      <changefreq>weekly</changefreq>
      <priority>0.8</priority>
    </url>
  `).join('');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${rootUrl}/</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>${rootUrl}/?view=compare</loc>
    <changefreq>monthly</changefreq>
    <priority>0.5</priority>
  </url>
  ${propertyUrls}
</urlset>`;
}

export function generatePropertySchema(property: Property, appUrl: string) {
  const rootUrl = appUrl || 'https://elysianestates.com';
  return {
    "@context": "https://schema.org",
    "@type": "SingleFamilyResidence",
    "name": property.name,
    "description": property.description,
    "image": property.image,
    "url": `${rootUrl}/?view=property-details&id=${property.id}`,
    "address": {
      "@type": "PostalAddress",
      "addressLocality": property.location,
      "addressCountry": "US"
    },
    "offers": {
      "@type": "Offer",
      "price": property.price,
      "priceCurrency": "USD",
      "businessFunction": property.status === 'For Sale' ? "http://purl.org/goodrelations/v1#Sell" : "http://purl.org/goodrelations/v1#LeaseOut"
    },
    "numberOfRooms": property.bedrooms + property.bathrooms,
    "numberOfBedrooms": property.bedrooms,
    "numberOfBathroomsTotal": property.bathrooms,
    "floorSize": {
      "@type": "QuantitativeValue",
      "value": parseFloat(property.area.replace(/,/g, '')),
      "unitCode": "FTK"
    }
  };
}
