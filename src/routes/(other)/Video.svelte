<script lang="ts">
	import { onMount } from "svelte";
	import recapPoster from "$lib/assets/images/thumbnails/trailer_thumbnail.png";
	import recapVideo from "$lib/assets/video/WAC_2026_Recap.mp4";

	let video: HTMLVideoElement;
	let showPreview = true;

	function playRecap() {
		showPreview = false;
		video.play().catch(() => {
			// Keep the player available if the browser requires a second gesture.
			video.controls = true;
		});
	}

	onMount(() => {
		const observer = new IntersectionObserver(([entry]) => {
			if (entry && !entry.isIntersecting) video.pause();
		});
		observer.observe(video);
		return () => observer.disconnect();
	});
</script>

<div
	aria-hidden="true"
	class="relative z-10 flex items-center justify-center py-6 sm:py-8"
>
	<div
		class="h-px w-40 sm:w-64 bg-gradient-to-r from-transparent via-white/45 to-transparent"
	></div>
	<div
		class="mx-4 h-2 w-2 rounded-full bg-white/60 shadow-[0_0_14px_rgba(255,255,255,0.7)]"
	></div>
	<div
		class="h-px w-40 sm:w-64 bg-gradient-to-r from-transparent via-white/45 to-transparent"
	></div>
</div>

<section
	id="videoSection"
	aria-labelledby="videoTitle"
	class="mt-12 pb-16 md:mt-20 lg:pb-24"
>
	<h2
		id="videoTitle"
		class="w-full text-center text-4xl sm:text-5xl text-white tracking-tighter font-semibold mb-6 sm:mb-8"
	>
		WAC 2026 Recap
	</h2>
	<div
		class="relative mx-auto aspect-video w-full overflow-hidden bg-black sm:w-5/6 sm:rounded-2xl sm:shadow-md"
	>
		<video
			bind:this={video}
			aria-label="WAC 2026 Recap"
			class="absolute inset-0 h-full w-full"
			poster={recapPoster}
			controls={!showPreview}
			playsinline
			muted
			preload="none"
			on:ended={() => (showPreview = true)}
		>
			<source src={recapVideo} type="video/mp4" />
			Your browser does not support the video tag.
		</video>

		{#if showPreview}
			<button
				type="button"
				class="group absolute inset-0 w-full focus-visible:outline-offset-[-5px]"
				aria-label="Play WAC 2026 Recap"
				on:click={playRecap}
			>
				<div
					aria-hidden="true"
					class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[90px] w-[90px] lg:h-[109px] lg:w-[109px] bg-zinc-950/40 backdrop-blur-md rounded-full flex justify-center items-center"
				>
					<div
						class="w-[18px] lg:w-[22px] text-white group-hover:scale-110 transition-all relative ease-linear duration-300 ml-1"
					>
						<svg
							width="100%"
							viewBox="0 0 20 23"
							fill="none"
							xmlns="http://www.w3.org/2000/svg"
						>
							<path
								d="M19 9.76795C20.3333 10.5378 20.3333 12.4623 19 13.2321L3.25 22.3253C1.91667 23.0951 0.250001 22.1329 0.250001 20.5933L0.250002 2.40673C0.250002 0.867131 1.91667 -0.0951185 3.25 0.674682L19 9.76795Z"
								fill="currentcolor"
							></path>
						</svg>
						<div
							class="opacity-0 group-hover:opacity-100 group-hover:blur-md text-white absolute inset-0 ease-linear duration-300"
						>
							<svg
								width="100%"
								viewBox="0 0 20 23"
								fill="none"
								xmlns="http://www.w3.org/2000/svg"
							>
								<path
									d="M19 9.76795C20.3333 10.5378 20.3333 12.4623 19 13.2321L3.25 22.3253C1.91667 23.0951 0.250001 22.1329 0.250001 20.5933L0.250002 2.40673C0.250002 0.867131 1.91667 -0.0951185 3.25 0.674682L19 9.76795Z"
									fill="currentcolor"
								></path>
							</svg>
						</div>
					</div>
				</div>
			</button>
		{/if}
	</div>
</section>
