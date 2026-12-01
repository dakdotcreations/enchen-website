import type { PageLoad } from './$types';
import type { Seo } from '$lib/seo';

export const load: PageLoad = () => ({
	seo: {
		title: 'Contact Enchen | Start Your Office Fit-Out Project',
		description:
			'Tell us about your office, fit-out or refurbishment in Kampala. Call +256 752 606 904 or email info@enchencreative.com. We reply within one business day.',
		breadcrumb: 'Contact',
	} satisfies Seo,
});
