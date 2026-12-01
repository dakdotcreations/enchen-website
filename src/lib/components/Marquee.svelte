<script lang="ts">
	// Only services Enchen actually delivers (see PRODUCT.md, Operating Context).
	const items = [
		'Office Design & Branding',
		'Interior Fit-Out',
		'Project Management',
		'Procurement & Tender Support',
		'3D Visualisation',
		'Residential Interiors',
		'Diplomatic Residences',
	]
</script>

<div class="marquee-wrap">
	<p class="sr-only">Services: {items.join(', ')}.</p>
	<div class="marquee-track" aria-hidden="true">
		{#each [0, 1] as _}
			{#each items as item}
				<span class="m-item">{item}</span>
				<span class="m-dot"></span>
			{/each}
		{/each}
	</div>
</div>

<style>
	.marquee-wrap {
		background: var(--dark);
		border-top: 1px solid rgba(250, 250, 248, 0.06);
		border-bottom: 1px solid rgba(250, 250, 248, 0.06);
		padding: var(--space-4) 0;
		overflow: hidden;
	}
	.marquee-track {
		display: flex;
		align-items: center;
		width: max-content;
		animation: marquee 40s linear infinite;
		white-space: nowrap;
	}
	.m-item {
		font-size: var(--text-base);
		letter-spacing: var(--tracking-sm);
		text-transform: uppercase;
		color: var(--white-60);
		padding: 0 var(--space-10);
		flex-shrink: 0;
	}
	.m-dot {
		width: 5px;
		height: 5px;
		background: var(--accent);
		transform: rotate(45deg);
		flex-shrink: 0;
	}
	@keyframes marquee {
		from {
			transform: translateX(0);
		}
		to {
			transform: translateX(-50%);
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.marquee-track {
			animation: none;
			flex-wrap: wrap;
			justify-content: center;
			width: auto;
			row-gap: var(--space-2);
		}
		.marquee-track > :nth-child(n + 15) {
			display: none;
		}
	}
</style>
