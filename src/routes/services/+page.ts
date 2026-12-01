import type { PageLoad } from './$types';
import type { Seo } from '$lib/seo';

export const load: PageLoad = () => ({
	seo: {
		title: 'Services | Office Design, Fit-Out & Project Management | Enchen',
		description:
			'Office design and branding, project management and tender support, 3D visualisation, residential and diplomatic interiors. Turnkey delivery across Uganda and East Africa.',
		breadcrumb: 'Services',
	} satisfies Seo,
});
