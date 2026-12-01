import type { PageLoad } from './$types';
import type { Seo } from '$lib/seo';

export const load: PageLoad = () => ({
	seo: {
		title: 'Client Testimonials | Enchen Creative Hub',
		description:
			'What clients say about working with Enchen Creative Hub on office fit-outs, commercial interiors and residential projects in Kampala, Uganda.',
		breadcrumb: 'Testimonials',
	} satisfies Seo,
});
