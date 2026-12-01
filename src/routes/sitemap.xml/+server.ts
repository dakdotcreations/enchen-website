import { projects } from '$lib/projects/index';
import { SITE_URL } from '$lib/seo';
import type { RequestHandler } from './$types';

// Built at deploy time from the live project list, so hidden projects never appear
// and new ones are picked up automatically.
export const prerender = true;

const staticPaths = ['/', '/services', '/portfolio', '/about', '/testimonials', '/contact'];

export const GET: RequestHandler = () => {
	const urls = [...staticPaths, ...projects.map((p) => `/portfolio/${p.slug}`)];
	const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((path) => `  <url><loc>${SITE_URL}${path === '/' ? '/' : path}</loc></url>`).join('\n')}
</urlset>
`;
	return new Response(body, {
		headers: { 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': 'max-age=0, s-maxage=3600' },
	});
};
