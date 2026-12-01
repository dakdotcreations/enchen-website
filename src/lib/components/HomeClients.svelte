<script lang="ts">
	import { projects } from '$lib/projects';

	// `project` links a logo to its case study when that project is published.
	const clients = [
		{ src: '/images/clients/wilken-telecom.webp', alt: 'Wilken Telecom', project: 'wilken-telecom-offices' },
		{ src: '/images/clients/padre-pio.webp', alt: 'Padre Pio Insurance', project: 'padre-pio-insurance' },
		{ src: '/images/clients/nita.webp', alt: 'NITA', project: 'nita-offices' },
		{ src: '/images/clients/pride-bank.webp', alt: 'Pride Bank' },
		{ src: '/images/clients/apa-insurance.webp', alt: 'APA Insurance' },
		{ src: '/images/clients/fao.webp', alt: 'FAO', project: 'fao-offices' },
		{ src: '/images/clients/finance-trust-bank.webp', alt: 'Finance Trust Bank', project: 'finance-trust-bank' },
		{ src: '/images/clients/morocan-consulate.webp', alt: 'Moroccan Consulate' },
	].map((c) => ({
		...c,
		href: c.project && projects.some((p) => p.slug === c.project) ? `/portfolio/${c.project}` : null,
	}));
</script>

<section id="clients" aria-labelledby="clients-title">
	<h2 class="clients-title" id="clients-title">Clients we’ve delivered for</h2>
	<ul class="clients-grid">
		{#each clients as client (client.src)}
			<li class="cl-item">
				{#if client.href}
					<a href={client.href} aria-label="{client.alt}: view the case study">
						<img src={client.src} alt={client.alt} loading="lazy" />
					</a>
				{:else}
					<img src={client.src} alt={client.alt} loading="lazy" />
				{/if}
			</li>
		{/each}
	</ul>
</section>

<style>
	#clients {
		background: var(--white);
		padding: var(--space-22) var(--padding-global);

		@media (max-width: 1024px) { padding: var(--space-16) var(--padding-global); }
	}

	.clients-title {
		font-family: var(--font-heading);
		font-size: var(--text-xl);
		font-weight: 700;
		letter-spacing: var(--tracking-snug);
		color: var(--text);
		margin-bottom: var(--space-10);
	}

	.clients-grid {
		list-style: none;
		display: grid;
		gap: var(--space-4);
		grid-template-columns: repeat(2, 1fr);

		@media (min-width: 720px) {
			grid-template-columns: repeat(4, 1fr);
		}

		@media (min-width: 1440px) {
			grid-template-columns: repeat(8, 1fr);
		}
	}

	.cl-item {
		display: flex;
		align-items: center;
		justify-content: center;
		padding: 0 var(--space-4);

		a {
			display: flex;
			border-radius: var(--space-2);
		}

		img {
			max-height: var(--space-32);
			max-width: 100%;
			object-fit: contain;
			filter: grayscale(10%) opacity(0.8);
			transition:
				filter 0.3s,
				transform 0.3s cubic-bezier(0.16, 1, 0.3, 1);
		}

		&:hover img {
			filter: grayscale(0%) opacity(1);
		}
		a:hover img,
		a:focus-visible img {
			transform: scale(1.06);
		}
	}
</style>
