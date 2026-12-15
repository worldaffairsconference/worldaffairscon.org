<script lang="ts">
	import { onMount } from "svelte";
	import { startBackgroundMotion } from "$lib/backgroundMotion";

	export let speed = 5.0;
	let canvasElement: HTMLCanvasElement;

	onMount(() => {
		// Project the original 1,000 white squares onto a 2D canvas. This keeps
		// the globe as the only WebGL context, even after a route change.
		const context = canvasElement.getContext("2d");
		if (!context) return;
		const stars = Array.from({ length: 1000 }, () => ({
			x: Math.random() * 3000 - 1500,
			y: Math.random() * 10000 - 3000,
			z: Math.random() * 3000 - 1500
		}));
		let rotation = 0;
		let focalLength = 0;

		function resize() {
			const ratio = window.devicePixelRatio || 1;
			canvasElement.width = Math.round(window.innerWidth * ratio);
			canvasElement.height = Math.round(window.innerHeight * ratio);
			// Same 50-degree perspective as the original Three.js camera.
			focalLength =
				canvasElement.height / (2 * Math.tan((25 * Math.PI) / 180));
		}

		resize();
		window.addEventListener("resize", resize);
		const stop = startBackgroundMotion((delta) => {
			const { width, height } = canvasElement;
			const travel = speed * 60 * delta;
			rotation += travel * 0.0006;
			const cos = Math.cos(rotation);
			const sin = Math.sin(rotation);
			context.clearRect(0, 0, width, height);
			context.fillStyle = "white";
			for (const star of stars) {
				star.y -= travel;
				if (star.y < 0) star.y = Math.random() * 10000 - 300;
				if (star.y < 0.1 || star.y > 2000) continue;

				// Camera faces positive Y with its eye one unit above the origin.
				const scale = focalLength / star.y;
				const x = width / 2 + (star.x * cos + star.z * sin) * scale;
				const y =
					height / 2 - (star.z * cos - star.x * sin - 1) * scale;
				if (x < 0 || x > width || y < 0 || y > height) continue;
				const size = Math.max(1, Math.round((height * 3) / star.y));
				context.fillRect(
					Math.round(x - size / 2),
					Math.round(y - size / 2),
					size,
					size
				);
			}
		});

		return () => {
			stop();
			window.removeEventListener("resize", resize);
		};
	});
</script>

<div class="relative inset-0 overflow-clip">
	<slot />

	<canvas
		data-wac-motion="stars"
		aria-hidden="true"
		bind:this={canvasElement}
		class="fixed inset-0 h-full w-full -z-10 pointer-events-none"
	/>
</div>
