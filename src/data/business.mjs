export const origin = 'https://www.markssc.com';
export const servicesPath = '/yorktown-automobile-repairs';

export const business = {
  name: "Mark’s Service Center",
  phone: '(765) 759-8202',
  tel: 'tel:+17657598202',
  street: '6500 W Kilgore Ave',
  city: 'Yorktown, IN 47396',
  hours: 'Mon–Fri · 7:30 AM–5:00 PM',
  booking: 'https://myalp.io/ukpeoc',
  pmaxBooking: 'https://myalp.io/eom6az',
  maps: 'https://www.google.com/maps?cid=1685212111322979603',
  directions: 'https://www.google.com/maps/dir/?api=1&destination=6500+W+Kilgore+Ave%2C+Yorktown%2C+IN+47396',
};

export const shopSchema = {
  '@context': 'https://schema.org',
  '@type': 'AutoRepair',
  '@id': origin + '/#shop',
  name: business.name,
  url: origin + '/',
  telephone: '+17657598202',
  logo: origin + '/images/logo.webp',
  image: [origin + '/images/shop-exterior.webp', origin + '/images/shop-bay.webp'],
  address: {
    '@type': 'PostalAddress',
    streetAddress: business.street,
    addressLocality: 'Yorktown',
    addressRegion: 'IN',
    postalCode: '47396',
    addressCountry: 'US',
  },
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    opens: '07:30',
    closes: '17:00',
  },
  foundingDate: '2005',
  hasMap: business.maps,
};

export function breadcrumbs(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [{ label: 'Home', href: '/' }, ...items].map(({ label, href }, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: label,
      item: origin + href,
    })),
  };
}
