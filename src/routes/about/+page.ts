import type { PageLoad } from './$types';
import type { Seo } from '$lib/seo';

export const load: PageLoad = () => ({
	seo: {
		title: 'About Enchen | Turnkey Interior Design Studio in Kampala',
		description:
			'Meet Enchen Creative Hub, a Kampala architectural and interior design firm. One accountable team owns every phase, from brief and concept to site supervision and handover.',
		breadcrumb: 'About',
	} satisfies Seo,
});
