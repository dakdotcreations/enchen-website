import type { PageLoad } from './$types';
import { DEFAULT_SEO } from '$lib/seo';

export const load: PageLoad = () => ({ seo: DEFAULT_SEO });
