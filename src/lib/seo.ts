import type { Project } from '$lib/types/project';
import { STUDIO_EMAIL, STUDIO_PHONE_HREF } from '$lib/contact';

export const SITE_URL = 'https://www.enchencreative.com';
export const SITE_NAME = 'Enchen Creative Hub';

/** Per-page SEO, returned from a route's `load` as `seo` and rendered by the root layout. */
export type Seo = {
	/** Full <title>. Keep under ~60 characters. */
	title: string;
	/** Meta description. Aim for 120–160 characters. */
	description: string;
	/** Absolute or root-relative image path for social previews. */
	image?: string;
	imageAlt?: string;
	imageWidth?: number;
	imageHeight?: number;
	type?: 'website' | 'article';
	/** Breadcrumb label for the last path segment; defaults to the humanised slug. */
	breadcrumb?: string;
	/** Extra JSON-LD objects for this page. */
	schema?: Record<string, unknown>[];
};

export const DEFAULT_IMAGE = {
	image: '/images/projects/wilkentel/1.webp',
	imageAlt: 'Wilken Telecom headquarters reception, an office fit-out by Enchen Creative Hub',
	imageWidth: 1920,
	imageHeight: 1080,
};

export const DEFAULT_SEO: Seo = {
	title: 'Enchen Creative Hub | Office Interior Design & Fit-Out, Kampala',
	description:
		'Turnkey architectural and interior design studio in Kampala, Uganda. One team takes your office from brief, 3D design and BOQs to procurement, fit-out and handover.',
	...DEFAULT_IMAGE,
	type: 'website',
};

export const absoluteUrl = (path: string) => (path.startsWith('http') ? path : `${SITE_URL}${path}`);

/** The business itself. Rendered on every page so search engines can tie pages to one entity. */
export const organizationSchema = {
	'@context': 'https://schema.org',
	'@type': 'ProfessionalService',
	'@id': `${SITE_URL}/#organization`,
	name: SITE_NAME,
	alternateName: 'Enchen',
	url: SITE_URL,
	logo: `${SITE_URL}/images/full-logo.png`,
	image: absoluteUrl(DEFAULT_IMAGE.image),
	description: DEFAULT_SEO.description,
	email: STUDIO_EMAIL,
	telephone: STUDIO_PHONE_HREF.replace('tel:', ''),
	foundingDate: '2024',
	address: {
		'@type': 'PostalAddress',
		addressLocality: 'Kampala',
		addressRegion: 'Nakasero',
		addressCountry: 'UG',
	},
	areaServed: [
		{ '@type': 'Country', name: 'Uganda' },
		{ '@type': 'Place', name: 'East Africa' },
	],
	openingHoursSpecification: [
		{
			'@type': 'OpeningHoursSpecification',
			dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
			opens: '08:00',
			closes: '18:00',
		},
		{
			'@type': 'OpeningHoursSpecification',
			dayOfWeek: 'Saturday',
			opens: '09:00',
			closes: '14:00',
		},
	],
	knowsAbout: [
		'Office interior design',
		'Corporate fit-out',
		'Workplace branding',
		'Project management',
		'Bills of Quantities',
		'3D visualisation',
		'Residential interior design',
		'Diplomatic residence interiors',
	],
};

/** Plain-text summary from a project's first text block, cut at a word boundary. */
export function projectDescription(project: Project, max = 158): string {
	const first = project.content.find((b) => b.type === 'text');
	const text = first && 'body' in first ? first.body.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim() : '';
	if (!text) return `${project.title}, an interior design project in ${project.location} by ${SITE_NAME}.`;
	if (text.length <= max) return text;
	return text.slice(0, text.lastIndexOf(' ', max - 1)).replace(/[,;:.]$/, '') + '…';
}

export function projectSeo(project: Project): Seo {
	const description = projectDescription(project);
	const image = project.thumbnail || DEFAULT_IMAGE.image;
	return {
		title: `${project.title} | Enchen Interior Design`,
		description,
		image,
		imageAlt: `${project.title}, designed by ${SITE_NAME}`,
		// Thumbnails vary in size; only state dimensions we know.
		imageWidth: project.thumbnail ? undefined : DEFAULT_IMAGE.imageWidth,
		imageHeight: project.thumbnail ? undefined : DEFAULT_IMAGE.imageHeight,
		type: 'article',
		breadcrumb: project.title,
		schema: [
			{
				'@context': 'https://schema.org',
				'@type': 'CreativeWork',
				name: project.title,
				description,
				url: `${SITE_URL}/portfolio/${project.slug}`,
				image: absoluteUrl(image),
				locationCreated: { '@type': 'Place', name: project.location },
				creator: { '@id': `${SITE_URL}/#organization` },
				genre: 'Interior design',
			},
		],
	};
}
