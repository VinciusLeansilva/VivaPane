import { BusinessConfig } from '../types';
import { SITE_URL } from '../config/pages';
import { getWeekdaySchedule } from './schedule';

const WEEKDAY_NAMES = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
];

const toTime = (minutes: number): string =>
  `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`;

/** Dados da padaria para o Google (Schema.org), sempre iguais aos exibidos no site. */
export function buildStructuredData(business: BusinessConfig): string {
  const [city, state] = business.cityState.split(/\s+-\s+/);
  const openingHours = WEEKDAY_NAMES.flatMap((dayOfWeek, weekday) => {
    const schedule = getWeekdaySchedule(business.hoursList, weekday);
    if (!schedule || schedule === 'closed') return [];
    return schedule.ranges.map(([opens, closes]) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek,
      opens: toTime(opens),
      closes: toTime(closes),
    }));
  });

  const data = {
    '@context': 'https://schema.org',
    '@type': 'Bakery',
    name: business.name,
    description: business.tagline,
    '@id': `${SITE_URL}/#padaria`,
    url: `${SITE_URL}/`,
    sameAs: [business.instagramUrl],
    hasMap: business.googleMapsDirectUrl,
    telephone: `+${business.whatsappNumber}`,
    address: {
      '@type': 'PostalAddress',
      streetAddress: business.streetAddress,
      addressLocality: city,
      addressRegion: state,
      addressCountry: 'BR',
    },
    openingHoursSpecification: openingHours,
  };
  // Impede que um texto com "</script>" encerre a tag antes da hora
  return JSON.stringify(data).replace(/</g, '\\u003c');
}
