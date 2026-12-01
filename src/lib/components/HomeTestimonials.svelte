<script lang="ts">
	import { homeTestimonials } from "$lib/testimonials"
	import { Quote } from "@lucide/svelte"
</script>

<section id="testimonials">
	<div class="s-label">Client Voices</div>
	<h2 class="s-title light">What Our Clients <span class="h-mag">Say</span></h2>
	<div class="test-grid">
		{#each homeTestimonials as testimonial}
			<figure class="test-card">
				<div class="q-mark" aria-hidden="true"><Quote size={28} /></div>
				<blockquote class="test-text">{testimonial.excerpt}</blockquote>
				<div class="test-div"></div>
				<figcaption>
					<div class="test-author">{testimonial.name}</div>
					<div class="test-role">{testimonial.role}</div>
				</figcaption>
			</figure>
		{/each}
	</div>
</section>

<style>
	#testimonials {
		background: var(--dark);
		padding: var(--space-30) var(--padding-global);
	}
	.test-grid {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: var(--space-4);
		margin-top: var(--space-10);
	}
	.test-card {
		background: var(--black-40);
		padding: var(--space-10);
        border-radius: var(--space-8);
        display: flex;
        flex-direction: column;
	}
	.q-mark {
		color: var(--accent-light);
		margin-bottom: var(--space-6);
	}
	.test-text {
		font-family: var(--font-heading);
		font-size: var(--text-body);
		font-style: normal;
		line-height: 1.85;
		color: var(--white-80);
		margin-bottom: var(--space-7);
	}
	.test-div {
		width: var(--space-6);
		height: 1px;
		background: var(--accent);
		margin-bottom: var(--space-6);
        margin-top: auto;
		opacity: 0.5;
	}
	.test-author {
		font-size: var(--text-base);
		text-transform: uppercase;
		letter-spacing: var(--tracking-wide);
		color: var(--white);
		margin-bottom: var(--space-1);
	}
	.test-role {
		font-size: var(--text-md);
		color: var(--white-60);
	}
	@media (max-width: 1024px) {
		#testimonials {
			padding: var(--space-20) var(--padding-global);
		}
		.test-grid {
			grid-template-columns: 1fr;
		}
	}
</style>
