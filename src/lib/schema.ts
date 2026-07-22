import { siteConfig } from '@/config/site';
import type { SiteConfig } from '@/config/site';

export interface LocalBusinessSchema {
  '@context': 'https://schema.org';
  '@type': 'LocalBusiness';
  name: string;
  description: string;
  url: string;
  telephone: string;
  email?: string;
  image?: string;
  address?: {
    '@type': 'PostalAddress';
    streetAddress: string;
    addressLocality: string;
    addressRegion: string;
    postalCode: string;
    addressCountry: string;
  };
  geo?: {
    '@type': 'GeoCoordinates';
    latitude: number;
    longitude: number;
  };
  openingHoursSpecification?: {
    '@type': 'OpeningHoursSpecification';
    dayOfWeek: string[];
    opens: string;
    closes: string;
  }[];
  areaServed?: {
    '@type': 'City';
    name: string;
  }[];
  priceRange?: string;
}

const DAY_MAP: Record<string, string[]> = {
  'Segunda a Sexta': ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
  'Segunda a Sábado': ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
  Sábado: ['Saturday'],
  Domingo: ['Sunday'],
};

export function generateLocalBusinessSchema(config: SiteConfig): LocalBusinessSchema | null {
  if (config.mode !== 'production') return null;

  const schema: LocalBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: config.brand.name,
    description: config.brand.description,
    url: config.seo.canonicalUrl,
    telephone: `+${config.nap.phone}`,
    priceRange: '$$',
  };

  if (config.nap.email) {
    schema.email = config.nap.email;
  }

  if (config.nap.address) {
    schema.address = {
      '@type': 'PostalAddress',
      streetAddress: config.nap.address.street,
      addressLocality: config.nap.address.city,
      addressRegion: config.nap.address.state,
      postalCode: config.nap.address.zip,
      addressCountry: 'BR',
    };

    if (config.nap.address.coordinates) {
      schema.geo = {
        '@type': 'GeoCoordinates',
        latitude: config.nap.address.coordinates.lat,
        longitude: config.nap.address.coordinates.lng,
      };
    }
  }

  schema.openingHoursSpecification = config.hours
    .filter((h) => !h.isClosed && h.open && h.close)
    .map((h) => {
      const days = DAY_MAP[h.days] || [h.days];
      return {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: days,
        opens: h.open,
        closes: h.close,
      };
    });

  schema.areaServed = config.areas.map((area) => ({
    '@type': 'City',
    name: area.region,
  }));

  return schema;
}