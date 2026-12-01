<script lang="ts">
	import { onMount } from 'svelte';

	// The intro is a ~10 MB video. It only plays on larger screens with a decent
	// connection; everywhere else the overlay is removed before anything downloads.
	const VIDEO_SRC = '/videos/video-1.mp4';
	const HOLD_MS = 2000; // how long the intro stays up once the video is playing
	const MAX_WAIT_MS = 3500; // never block the page longer than this, loaded or not

	let video: HTMLVideoElement | undefined = $state();
	let phase = $state<'showing' | 'leaving' | 'gone'>('showing');

	function shouldSkip(): boolean {
		if (window.matchMedia('(max-width: 768px), (prefers-reduced-motion: reduce)').matches) return true;
		const conn = (navigator as Navigator & {
			connection?: { saveData?: boolean; effectiveType?: string };
		}).connection;
		if (conn?.saveData) return true;
		if (conn?.effectiveType && /(^|-)(2g|3g)$/.test(conn.effectiveType)) return true;
		return false;
	}

	function leave() {
		if (phase !== 'showing') return;
		phase = 'leaving';
		setTimeout(() => (phase = 'gone'), 800);
	}

	onMount(() => {
		if (shouldSkip() || !video) {
			phase = 'gone';
			return;
		}

		let holdTimer: ReturnType<typeof setTimeout> | undefined;
		const onPlaying = () => {
			clearTimeout(holdTimer);
			holdTimer = setTimeout(leave, HOLD_MS);
		};
		video.addEventListener('playing', onPlaying, { once: true });
		video.addEventListener('error', leave, { once: true });
		video.src = VIDEO_SRC;
		video.play().catch(leave);

		const failsafe = setTimeout(leave, MAX_WAIT_MS);
		return () => {
			clearTimeout(holdTimer);
			clearTimeout(failsafe);
			video?.removeEventListener('playing', onPlaying);
		};
	});
</script>

<svelte:head>
	<noscript><style>.video-loader { display: none !important; }</style></noscript>
</svelte:head>

{#if phase !== 'gone'}
	<div class="video-loader" class:leaving={phase === 'leaving'} aria-hidden="true">
		<video bind:this={video} muted playsinline preload="none" class="background-video"></video>
	</div>
{/if}

<style>
	.video-loader {
		position: fixed;
		inset: 0;
		z-index: 9999;
		background: var(--dark);
		transition: opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1);
	}
	.video-loader.leaving {
		opacity: 0;
		pointer-events: none;
	}
	/* Hidden before hydration where it would be skipped, so mobile never sees a black frame */
	@media (max-width: 768px), (prefers-reduced-motion: reduce) {
		.video-loader {
			display: none;
		}
	}
	.background-video {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}
</style>
