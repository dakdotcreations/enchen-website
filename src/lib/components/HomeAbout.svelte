<script lang="ts">
	import { ArrowRight } from '@lucide/svelte';
	import { slideIn } from '$lib/animations/anims';
	import { PROCESS_STEPS } from '$lib/process';

	let intro: HTMLElement;
	let stepList: HTMLElement;

	$effect(() => {
		slideIn(intro, { top: 60 });
		slideIn(stepList, { top: 60, start: 'top 85%', end: 'top 35%' });
	});
</script>

<section id="about" aria-labelledby="about-title">
	<div class="s-label">About Enchen</div>
	<div class="about-grid">
		<div class="about-intro" bind:this={intro}>
			<h2 class="s-title" id="about-title">
				One team, <span class="h-accent">from brief to handover</span>
			</h2>
			<p class="s-body slide-in">
				Enchen Creative Hub is a turnkey architectural and interior design company. We turn
				workplaces and commercial spaces into high-impact environments that carry your brand,
				from concept to completion.
			</p>
			<p class="s-body slide-in">
				Instead of managing a designer, a quantity surveyor and contractors separately, you deal
				with one accountable firm. The team that designs your space also prices it, procures it,
				supervises the works and hands it over.
			</p>
			<a href="/about#process" class="about-link slide-in">
				<span>How we work</span>
				<ArrowRight size={16} />
			</a>
		</div>

		<ol class="steps" bind:this={stepList} aria-label="Our six-phase process">
			{#each PROCESS_STEPS as step (step.num)}
				<li class="step slide-in">
					<span class="step-num">{step.num}</span>
					<div>
						<h3 class="step-title">{step.short}</h3>
						<p class="step-desc">{step.desc}</p>
					</div>
				</li>
			{/each}
		</ol>
	</div>
</section>

<style>
	#about {
		background: var(--off-white);
		padding: var(--space-30) var(--padding-global);
	}

	.about-grid {
		display: grid;
		grid-template-columns: 1fr 1.1fr;
		gap: var(--space-22);
		align-items: start;
		margin-top: var(--space-6);
	}

	.about-intro {
		position: sticky;
		top: var(--space-28);

		.s-body {
			position: relative;
			max-width: 34rem;
		}
		.s-body + .s-body {
			margin-top: var(--space-5);
		}
	}

	.about-link {
		position: relative;
		display: inline-flex;
		align-items: center;
		gap: var(--space-2);
		margin-top: var(--space-8);
		font-size: var(--text-md);
		font-weight: 500;
		color: var(--text);
		text-decoration: underline;
		text-decoration-color: var(--accent);
		text-underline-offset: 6px;

		:global(svg) {
			transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1);
		}
		&:hover {
			color: var(--accent);
		}
		&:hover :global(svg) {
			transform: translateX(4px);
		}
	}

	.steps {
		list-style: none;
		border-top: 1px solid var(--border);
	}
	.step {
		position: relative;
		display: grid;
		grid-template-columns: var(--space-12) 1fr;
		gap: var(--space-4);
		padding: var(--space-6) 0;
		border-bottom: 1px solid var(--border);
	}
	.step-num {
		font-family: var(--font-heading);
		font-size: var(--text-md);
		font-weight: 700;
		color: var(--accent);
		padding-top: 0.2em;
		font-variant-numeric: tabular-nums;
	}
	.step-title {
		font-family: var(--font-heading);
		font-size: var(--text-xl);
		font-weight: 700;
		letter-spacing: var(--tracking-snug);
		line-height: 1.25;
		color: var(--text);
		margin-bottom: var(--space-2);
	}
	.step-desc {
		font-size: var(--text-md);
		line-height: 1.7;
		color: var(--text-mid);
		max-width: 40rem;
	}

	@media (max-width: 1024px) {
		.about-grid {
			grid-template-columns: 1fr;
			gap: var(--space-12);
		}
		.about-intro {
			position: static;
		}
	}
	@media (max-width: 640px) {
		#about {
			padding: var(--space-20) var(--padding-global);
		}
		.step {
			grid-template-columns: var(--space-8) 1fr;
			gap: var(--space-3);
		}
	}
</style>
