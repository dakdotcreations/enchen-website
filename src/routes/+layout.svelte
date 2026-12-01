<script lang="ts">
	import '../app.css';
	import { afterNavigate, onNavigate } from '$app/navigation';
	import { page } from '$app/state';

	import Footer from '$lib/components/sections/footer.svelte';
	import Navbar from '$lib/components/sections/Navbar.svelte';
	import PageLoader from '$lib/components/PageLoader.svelte';
	import VideoLoader from '$lib/components/VideoLoader.svelte';
	import Lenis from 'lenis';
	import { loadGsap } from '$lib/utils/useGsap';
	import { setLenisInstance } from '$lib/lenis';
	import { fadeIn } from '$lib/animations/anims';
	import { SITE_URL, SITE_NAME, DEFAULT_SEO, absoluteUrl, organizationSchema, type Seo } from '$lib/seo';



	function humanizePathSegment(segment: string): string {
		return segment
			.replace(/-/g, ' ')
			.split(' ')
			.filter(Boolean)
			.map((word) => word.charAt(0).toUpperCase() + word.slice(1))
			.join(' ');
	}

	const currentPath = $derived.by(() => {
		const pathname = page.url.pathname;
		if (pathname === '/') return '/';
		return pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
	});

	const canonicalUrl = $derived(`${SITE_URL}${currentPath === '/' ? '' : currentPath}`);

	const seo = $derived.by((): Seo => {
		if (page.status >= 400) {
			return { ...DEFAULT_SEO, title: `${page.status === 404 ? 'Page not found' : 'Something went wrong'} | ${SITE_NAME}` };
		}
		const fromPage = page.data?.seo as Seo | undefined;
		if (fromPage) return { ...DEFAULT_SEO, ...fromPage };
		// Fallback for any route that forgets to set SEO (and error pages)
		const segments = currentPath.split('/').filter(Boolean);
		const last = segments[segments.length - 1];
		return currentPath === '/'
			? DEFAULT_SEO
			: { ...DEFAULT_SEO, title: `${humanizePathSegment(last)} | ${SITE_NAME}` };
	});
	const isError = $derived(page.status >= 400);

	const breadcrumbSchema = $derived.by(() => {
		const segments = currentPath.split('/').filter(Boolean);
		const list = [
			{
				'@type': 'ListItem',
				position: 1,
				name: 'Home',
				item: SITE_URL
			}
		];

		segments.forEach((segment, index) => {
			list.push({
				'@type': 'ListItem',
				position: index + 2,
				name:
					index === segments.length - 1 && seo.breadcrumb
						? seo.breadcrumb
						: humanizePathSegment(segment),
				item: `${SITE_URL}/${segments.slice(0, index + 1).join('/')}`
			});
		});

		return JSON.stringify({
			'@context': 'https://schema.org',
			'@type': 'BreadcrumbList',
			itemListElement: list
		});
	});

	const websiteSchema = JSON.stringify({
		'@context': 'https://schema.org',
		'@type': 'WebSite',
		'@id': `${SITE_URL}/#website`,
		name: SITE_NAME,
		url: SITE_URL,
		inLanguage: 'en-GB',
		publisher: { '@id': `${SITE_URL}/#organization` },
		creator: {
			'@type': 'Organization',
			name: 'DakDot Creations',
			url: 'https://dakdot.com'
		}
	});
	const orgSchema = JSON.stringify(organizationSchema);
	// Escape "<" so content can never close the surrounding <script> tag.
	const ld = (json: string) => json.replace(/</g, '\\u003c');

	let { children } = $props();

	let curtain = $state<'idle' | 'cover' | 'lift'>('idle');

	// loading screen
	let loading = $state(true);
	let isFirstLoad = $state(true);

	function setupReveal() {
		const obs = new IntersectionObserver(
			(entries) => entries.forEach((e) => {
				if (e.isIntersecting) {
					e.target.classList.add('visible');
					obs.unobserve(e.target);
				}
			}),
			{ threshold: 0.08 }
		);
		document.querySelectorAll('.reveal').forEach((el) => {
			if (!el.classList.contains('visible')) {
				obs.observe(el);
			}
		});
	}

	async function initLenis() {
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		const { gsap, ScrollTrigger } = await loadGsap();
		const lenis = new Lenis({
			duration: 1.5,
			easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t))
		});
		setLenisInstance(lenis);
		// Single subscription for every ScrollTrigger on the site; components must not add their own.
		lenis.on('scroll', ScrollTrigger.update);

		// GSAP ticker drives Lenis, cleaner than a manual rAF loop
		gsap.ticker.add((time: number) => lenis.raf(time * 1000));
		gsap.ticker.lagSmoothing(0);
	}

	$effect(() => {
		// ── Loading screen ──
		const startTime = Date.now();
		const MIN_DISPLAY = 800;

		function finishLoading() {
			const elapsed = Date.now() - startTime;
			const remaining = Math.max(0, MIN_DISPLAY - elapsed);
			setTimeout(() => { loading = false; }, remaining);
		}

		if (document.readyState === 'complete') {
			finishLoading();
		} else {
			window.addEventListener('load', finishLoading, { once: true });
		}

		initLenis();

		// ── Initial setup (fixes HMR vanish) ──
		requestAnimationFrame(setupReveal);
		fadeIn();
	});

	onNavigate(() => {
		curtain = 'cover';
		// hold navigation until the cover animation completes (450ms)
		return new Promise<void>(resolve => setTimeout(resolve, 450));
	});

	afterNavigate(() => {
		window.scrollTo({ top: 0, behavior: 'instant' });
		if (!isFirstLoad) {
			curtain = 'lift';
			setTimeout(() => { curtain = 'idle'; }, 500);
		}
		isFirstLoad = false;

		document.querySelectorAll('.reveal').forEach((el) => el.classList.remove('visible'));
		setupReveal();
	});
</script>

<svelte:head>
	<title>{seo.title}</title>
	<meta name="description" content={seo.description} />
	{#if isError}
		<meta name="robots" content="noindex" />
	{:else}
		<link rel="canonical" href={canonicalUrl} />
	{/if}
	<meta name="author" content={SITE_NAME} />
	<meta name="designer" content="DakDot Creations, https://dakdot.com" />
	<meta name="web_author" content="DakDot Creations, https://dakdot.com" />
	<link rel="author" href="/humans.txt" type="text/plain" />

	<meta property="og:type" content={seo.type ?? 'website'} />
	<meta property="og:site_name" content={SITE_NAME} />
	<meta property="og:title" content={seo.title} />
	<meta property="og:description" content={seo.description} />
	<meta property="og:url" content={canonicalUrl} />
	<meta property="og:image" content={absoluteUrl(seo.image!)} />
	{#if seo.imageWidth && seo.imageHeight}
		<meta property="og:image:width" content={String(seo.imageWidth)} />
		<meta property="og:image:height" content={String(seo.imageHeight)} />
	{/if}
	<meta property="og:image:alt" content={seo.imageAlt} />
	<meta property="og:locale" content="en_GB" />

	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={seo.title} />
	<meta name="twitter:description" content={seo.description} />
	<meta name="twitter:image" content={absoluteUrl(seo.image!)} />
	<meta name="twitter:image:alt" content={seo.imageAlt} />

	{@html `<script type="application/ld+json">${ld(orgSchema)}</script>`}
	{@html `<script type="application/ld+json">${ld(websiteSchema)}</script>`}
	{@html `<script type="application/ld+json">${ld(breadcrumbSchema)}</script>`}
	{#each seo.schema ?? [] as extra}
		{@html `<script type="application/ld+json">${ld(JSON.stringify(extra))}</script>`}
	{/each}
</svelte:head>

<!-- <PageLoader {loading} /> -->

<VideoLoader />

<!-- Page transition curtain -->
<div class="curtain" class:cover={curtain === 'cover'} class:lift={curtain === 'lift'}></div>

<Navbar />

{@render children()}

<Footer />
