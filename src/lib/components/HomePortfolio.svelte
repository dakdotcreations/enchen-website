<script lang="ts">
	import { projects } from '$lib/projects';
	import { slideIn } from "$lib/animations/anims";
	import { ArrowRight } from "@lucide/svelte";

	const featuredSlugs = [
		'wilken-telecom-offices',
		'padre-pio-insurance',
		'fao-offices',
		'finance-trust-bank',
		'nita-offices',
	];
	// Missing or hidden projects are skipped rather than crashing the grid.
	const featured = featuredSlugs.flatMap((slug) => projects.filter((p) => p.slug === slug));

	let portfolioGrid: HTMLElement;

	$effect(() => {
		slideIn(portfolioGrid, { top: 50, start: 'top 90%', end: 'top 60%' });
	});
</script>

<section id="portfolio" aria-labelledby="portfolio-title">
	<div class="port-head">
		<div>
			<div class="s-label">Our Work</div>
			<h2 class="s-title light" id="portfolio-title">Featured <span class="h-accent">Projects</span></h2>
		</div>
		<a href="/portfolio" class="port-all">
			<span>View all projects</span>
			<ArrowRight size={16} />
		</a>
	</div>
	<div class="port-grid" bind:this={portfolioGrid}>
		{#each featured as item (item.slug)}
			<a href="/portfolio/{item.slug}" class="port-item slide-in">
				<div class="port-img">
					<div class="port-inner" style="background-image:url('{item.thumbnail}');"></div>
				</div>
				<div class="port-overlay">
					<div class="port-name">{item.title}</div>
					<ArrowRight size={18} />
				</div>
			</a>
		{/each}
	</div>
	<div class="port-cta">
		<p class="port-cta-text">Planning an office, a fit-out or a refurbishment?</p>
		<a href="/contact" class="btn primary">
			<span>Discuss your project</span>
			<ArrowRight size={16} />
		</a>
	</div>
</section>

<style>
	#portfolio {
		background: var(--dark);
		padding: var(--space-30) var(--padding-global);

		@media (max-width: 1024px) { padding: var(--space-20) var(--padding-global); }
	}

	.port-head {
		display: flex;
		justify-content: space-between;
		align-items: flex-end;
		gap: var(--space-6);
		flex-wrap: wrap;
		margin-bottom: var(--space-11);
	}
	.port-head .s-title {
		margin-bottom: 0;
	}
	.port-all {
		display: inline-flex;
		align-items: center;
		gap: var(--space-2);
		font-size: var(--text-md);
		font-weight: 500;
		color: var(--white-80);
		text-decoration: underline;
		text-decoration-color: var(--accent);
		text-underline-offset: 6px;
		transition: color 0.2s;

		&:hover {
			color: var(--white);
		}
	}

	.port-grid {
		display: grid;
		grid-template-columns: repeat(12, 1fr);
		grid-template-rows: 28rem 20rem;
		grid-template-areas:
			"p1 p1 p1 p1 p1 p1 p1 p2 p2 p2 p2 p2"
			"p3 p3 p3 p3 p4 p4 p4 p4 p5 p5 p5 p5";
		gap: var(--space-4);

		& > :nth-child(1) { grid-area: p1; }
		& > :nth-child(2) { grid-area: p2; }
		& > :nth-child(3) { grid-area: p3; }
		& > :nth-child(4) { grid-area: p4; }
		& > :nth-child(5) { grid-area: p5; }

		@media (max-width: 1024px) {
			grid-template-columns: 1fr 1fr;
			grid-template-rows: repeat(3, 18rem);
			grid-template-areas:
				"p1 p2"
				"p3 p4"
				"p5 p5";
		}

		@media (max-width: 640px) {
			grid-template-columns: 1fr;
			grid-template-rows: repeat(5, 16rem);
			grid-template-areas: "p1" "p2" "p3" "p4" "p5";
		}
	}

	.port-item {
		position: relative;
		overflow: hidden;
		display: block;
		text-decoration: none;
		border-radius: var(--space-8);

		&:hover .port-inner,
		&:focus-visible .port-inner { transform: scale(1.04); }
		&:hover .port-overlay :global(svg),
		&:focus-visible .port-overlay :global(svg) {
			opacity: 1;
			transform: translateX(0);
		}
	}

	.port-img {
		width: 100%;
		height: 100%;
		position: relative;
		overflow: hidden;
	}

	.port-inner {
		position: absolute;
		inset: 0;
		transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
		background-size: cover;
		background-position: center;
	}

	.port-overlay {
		position: absolute;
		inset: 0;
		background: linear-gradient(to top, rgba(12, 12, 12, 0.8) 0%, rgba(12, 12, 12, 0) 45%);
		display: flex;
		align-items: flex-end;
		justify-content: space-between;
		gap: var(--space-4);
		padding: var(--space-6);
		color: var(--white);

		:global(svg) {
			flex-shrink: 0;
			opacity: 0;
			transform: translateX(-6px);
			transition: opacity 0.3s, transform 0.3s cubic-bezier(0.16, 1, 0.3, 1);
		}
	}

	.port-name {
		font-family: var(--font-heading);
		font-size: var(--text-lg);
		font-weight: 700;
		letter-spacing: var(--tracking-snug);
		line-height: 1.25;
		color: var(--white);
	}

	.port-cta {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: var(--space-6);
		flex-wrap: wrap;
		margin-top: var(--space-14);
	}
	.port-cta-text {
		font-size: var(--text-lg);
		color: var(--white-80);
	}
</style>
