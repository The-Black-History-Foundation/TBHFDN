import { absoluteSiteUrl, getSiteUrl } from '@/lib/site';
import {
  GATHERING_EVENT,
  GATHERING_EVENT_END_ISO,
  GATHERING_EVENT_START_ISO,
} from '@/lib/the-gathering';

export function generateOrganizationSchema() {
  const siteUrl = getSiteUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'The Black History Foundation',
    url: siteUrl,
    logo: absoluteSiteUrl('/Logos/TBHF_Logo_Full Color.png'),
    description: 'The Black History Foundation is dedicated to empowering the African diaspora by preserving and promoting African history, culture, and heritage.',
    sameAs: [
      'https://x.com/theresavkennedy',
      'https://facebook.com/groups/721668592155966',
      'https://instagram.com/blackhistorydao',
      'https://www.linkedin.com/company/black-history-dao/'
    ],
    address: {
      '@type': 'PostalAddress',
      streetAddress: '123 History Ave',
      addressLocality: 'Washington',
      addressRegion: 'DC',
      postalCode: '20001',
      addressCountry: 'US'
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+1-800-555-5555',
      contactType: 'customer service',
      email: 'info@theblackhistoryfoundation.org'
    }
  };
}

export function generateNonprofitSchema() {
  const siteUrl = getSiteUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'NonprofitOrganization',
    name: 'The Black History Foundation',
    url: siteUrl,
    logo: absoluteSiteUrl('/Logos/TBHF_Logo_Full Color.png'),
    description: 'The Black History Foundation is dedicated to empowering the African diaspora by preserving and promoting African history, culture, and heritage.',
    nonprofitStatus: '501c3',
    taxID: '12-3456789',
    foundingDate: '2022',
    foundingLocation: {
      '@type': 'Place',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Washington',
        addressRegion: 'DC',
        addressCountry: 'US'
      }
    },
    email: 'info@theblackhistoryfoundation.org',
    telephone: '+1-800-555-5555',
    sameAs: [
      'https://x.com/theresavkennedy',
      'https://facebook.com/groups/721668592155966',
      'https://instagram.com/blackhistorydao',
      'https://www.linkedin.com/company/black-history-dao/'
    ]
  };
}

const gatheringPageDescription =
  'The Gathering: Black Tech, AI & Business Mixer on Wednesday, January 6, 2027, 8:00–10:00 PM PT at Foreign Exchange in the Las Vegas Arts District during CES week—TBHF’s inaugural fundraiser with the Black History Wiki launch and The Gathering Inaugural Honors 2027, honoring those who preserve, illuminate, and make Black history.';

export function generateGatheringEventSchema() {
  const siteUrl = getSiteUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: `${GATHERING_EVENT.name}: ${GATHERING_EVENT.subtitle}`,
    description: gatheringPageDescription,
    startDate: GATHERING_EVENT_START_ISO,
    endDate: GATHERING_EVENT_END_ISO,
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    location: {
      '@type': 'Place',
      name: GATHERING_EVENT.venueName,
      address: {
        '@type': 'PostalAddress',
        streetAddress: GATHERING_EVENT.venueAddressLine1,
        addressLocality: 'Las Vegas',
        addressRegion: 'NV',
        postalCode: '89101',
        addressCountry: 'US',
      },
    },
    url: absoluteSiteUrl(`/${GATHERING_EVENT.slug}`),
    organizer: {
      '@type': 'Organization',
      name: 'The Black History Foundation',
      url: siteUrl,
    },
  };
}