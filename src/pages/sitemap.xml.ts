import type { APIRoute } from 'astro';
import { origin, servicesPath } from '../data/business.mjs';
import { pages } from '../data/pages.mjs';
import { services, serviceHref } from '../data/services.mjs';
import { vehicles, vehicleHref } from '../data/vehicles.mjs';

export const GET: APIRoute = () => {
  const paths = [
    '/', servicesPath, '/vehicles',
    ...pages.map(page => '/' + page.slug),
    ...services.map(service => serviceHref(service.slug)),
    ...vehicles.map(vehicle => vehicleHref(vehicle.slug)),
  ];
  const urls = paths.map(path => `  <url><loc>${origin}${path}</loc></url>`).join('\n');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
