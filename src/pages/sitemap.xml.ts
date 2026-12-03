import type { APIRoute } from 'astro';
import { site, locales } from '../data/site';
import { projects, liveSectors } from '../data/projects';
import { destinations } from '../data/editorial';
import { campaignLanguages } from '../data/yachting';

export const GET: APIRoute = () => {
  const paths = ['', 'work', 'atlas', 'collective', 'destinations', 'sectors', 'contact', 'bespoke', 'credits', 'privacy',
    ...projects.map(project => 'projects/' + project.id),
    ...liveSectors.map(sector => 'sectors/' + sector.id),
    ...destinations.map(destination => 'destinations/' + destination.id), 'yachting'];
  const entries = paths.flatMap(path => {
    const languages = path === 'yachting' ? campaignLanguages : locales;
    const url = (lang: string) => site.url + '/' + lang + '/' + (path ? path + '/' : '');
    const alternate = languages.map(lang => `<xhtml:link rel="alternate" hreflang="${lang}" href="${url(lang)}"/>`).join('');
    return languages.map(lang => `<url><loc>${url(lang)}</loc>${alternate}</url>`);
  });
  const xml = '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">' + entries.join('') + '</urlset>';
  return new Response(xml, { headers: { 'Content-Type': 'application/xml' } });
};
