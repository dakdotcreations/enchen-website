import type { PageLoad } from './$types';
import type { Seo } from '$lib/seo';

export const load: PageLoad = () => ({
	seo: {
		title: 'Portfolio | Office & Commercial Interiors in Kampala | Enchen',
		description:
			'Completed fit-outs for banks, insurers, telecoms, UN agencies and government offices in Kampala, including Finance Trust Bank, FAO Uganda, NITA and Wilken Telecom.',
		breadcrumb: 'Portfolio',
	} satisfies Seo,
});
