<script lang="ts">
	import { slideIn } from "$lib/animations/anims";
	import { PROCESS_STEPS } from "$lib/process";

	const steps = PROCESS_STEPS;

	let stepsContainer: HTMLDivElement;

    $effect(() => {
        slideIn(stepsContainer, { top: 100, start: 'top 90%', end: 'top 30%', markers: false });
    });
	
</script>

<section id="process">
	<div class="s-label">How We Work</div>
	<h2 class="s-title">Our <span class="h-mag">Process</span></h2>

	<div class="process-track" bind:this={stepsContainer}>
		{#each steps as step, idx}
			<div class="p-step slide-in">
				<h3 class="p-title">
                    <span class="p-num">{step.num}.</span>
                    {step.title}
                </h3>
				<p class="p-desc">{step.desc}</p>
			</div>
		{/each}
	</div>
</section>

<style>
	#process {
		background: var(--off-white);
		padding: var(--padding-global);
	}

	.process-track {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: var(--space-8);
		margin-top: 4.5rem;
	}

	.p-step {
		position: relative;
		overflow: hidden;
		display: flex;
		flex-direction: column;
        gap: var(--space-4);

		&:hover{
            .p-num {
                color: var(--accent);
            }
        }

	}

	.p-num {
		position: relative;
		font-family: var(--font-heading);
		font-weight: 700;
		color: var(--black-60);
		transition: color 0.3s ease;
	}

	.p-title {
		position: relative;
		z-index: 1;
		font-family: var(--font-heading);
		font-size: var(--text-xl);
		font-weight: 700;
		letter-spacing: var(--tracking-tight);
		color: var(--text);
		line-height: 1.2;
	}

	.p-desc {
		position: relative;
		z-index: 1;
		font-size: var(--text-body);
		line-height: 1.8;
		color: var(--black-60);
	}

	/* ── Tablet ── */
	@media (max-width: 1024px) {
		#process {
			padding: 5rem 2.5rem;
		}

		.process-track {
			grid-template-columns: repeat(2, 1fr);
		}

		.p-step {
			padding: 2rem;
		}
	}

	/* ── Mobile ── */
	@media (max-width: 640px) {
		#process {
			padding: 4rem 1.5rem;
		}

		.process-track {
			grid-template-columns: 1fr;
		}

		.p-step {
			padding: 1.75rem;
		}
	}
</style>


