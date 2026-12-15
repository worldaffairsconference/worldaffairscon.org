<script lang="ts">
	import { onMount } from "svelte";
	import { startBackgroundMotion } from "$lib/backgroundMotion";
	import {
		AmbientLight,
		BufferGeometry,
		CanvasTexture,
		Float32BufferAttribute,
		MathUtils,
		Mesh,
		MeshPhongMaterial,
		PerspectiveCamera,
		PointLight,
		Points,
		PointsMaterial,
		Scene,
		SphereGeometry,
		SRGBColorSpace,
		TextureLoader,
		WebGLRenderer
	} from "three";

	export let approach: number;
	export let progress: number;

	let canvas: HTMLCanvasElement;
	let fallback = false;
	let starFraction = 1;
	let paintSky:
		| ((y: number, z: number, fraction: number) => void)
		| undefined;

	// Both render paths follow the same continuous scroll position.
	$: cameraY = 123 - 35 * approach - 150 * progress;
	$: cameraZ = 125 - 7 * approach + 122 * progress;
	$: paintSky?.(cameraY, cameraZ, starFraction);

	// The two maps rotate independently. Scroll changes only the camera.
	const earthPeriod = 150; // seconds per revolution
	const cloudPeriod = 90;

	function starPositions() {
		// The original sky has 500 stars, plus another 35% in the lower half.
		const total = 500;
		const positions = [];
		for (let i = 0; i < total + Math.floor(total * 0.35); i++) {
			positions.push(
				MathUtils.randFloatSpread(500),
				i < total
					? MathUtils.randFloatSpread(500)
					: -Math.random() * 250,
				MathUtils.randFloatSpread(600)
			);
		}
		return new Float32BufferAttribute(positions, 3);
	}

	function starSprite() {
		const sprite = document.createElement("canvas");
		sprite.width = sprite.height = 64;
		const context = sprite.getContext("2d");
		if (!context) return sprite;
		const gradient = context.createRadialGradient(32, 32, 0, 32, 32, 32);
		gradient.addColorStop(0, "white");
		gradient.addColorStop(0.4, "rgba(255,255,255,0.8)");
		gradient.addColorStop(1, "rgba(255,255,255,0)");
		context.fillStyle = gradient;
		context.fillRect(0, 0, 64, 64);
		return sprite;
	}

	// Without WebGL, project the same sky onto a 2D canvas on scroll or resize.
	function useFlatSky(
		positions: Float32BufferAttribute,
		sprite: HTMLCanvasElement
	) {
		const context = canvas.getContext("2d");
		if (!context) return;
		paintSky = (y, z, fraction) => {
			const { width, height } = canvas;
			const focalLength = height / (2 * Math.tan(MathUtils.degToRad(25)));
			context.clearRect(0, 0, width, height);
			const count = Math.floor(positions.count * fraction);
			for (let i = 0; i < count; i++) {
				const depth = z - positions.getZ(i);
				if (depth < 1) continue;
				const scale = focalLength / depth;
				const x = width / 2 + positions.getX(i) * scale;
				const top = height / 2 - (positions.getY(i) - y) * scale;
				if (x < 0 || x > width || top < 0 || top > height) continue;
				const radius = height / depth;
				context.drawImage(
					sprite,
					x - radius,
					top - radius,
					radius * 2,
					radius * 2
				);
			}
		};
		const observer = new ResizeObserver(() => {
			canvas.width = canvas.clientWidth;
			canvas.height = canvas.clientHeight;
			paintSky?.(cameraY, cameraZ, starFraction);
		});
		observer.observe(canvas);
		return () => observer.disconnect();
	}

	onMount(() => {
		const recap = document.getElementById("videoSection");
		function updateStars() {
			if (recap)
				starFraction = MathUtils.clamp(
					recap.getBoundingClientRect().top / window.innerHeight,
					0,
					1
				);
		}
		updateStars();
		window.addEventListener("scroll", updateStars, { passive: true });
		window.addEventListener("resize", updateStars);
		return () => {
			window.removeEventListener("scroll", updateStars);
			window.removeEventListener("resize", updateStars);
		};
	});

	onMount(() => {
		const positions = starPositions();
		const sprite = starSprite();
		let renderer: WebGLRenderer;
		try {
			renderer = new WebGLRenderer({
				canvas,
				alpha: true,
				antialias: true
			});
		} catch {
			fallback = true;
			return useFlatSky(positions, sprite);
		}

		const scene = new Scene();
		const camera = new PerspectiveCamera();
		const sun = new PointLight(0xffffff, 1);
		sun.position.set(700, 270, 500);
		scene.add(sun, new AmbientLight(0xcccccc, 0.01));

		const starsGeometry = new BufferGeometry();
		starsGeometry.setAttribute("position", positions);
		const starTexture = new CanvasTexture(sprite);
		starTexture.colorSpace = SRGBColorSpace;
		const starsMaterial = new PointsMaterial({
			color: 0xffffff,
			size: 4,
			map: starTexture,
			transparent: true,
			alphaTest: 0.2,
			depthWrite: false
		});
		scene.add(new Points(starsGeometry, starsMaterial));

		const surface = new MeshPhongMaterial({
			shininess: 0,
			specular: 0x021563
		});
		const clouds = new MeshPhongMaterial({ transparent: true });
		const earth = new Mesh(new SphereGeometry(100, 128, 128), surface);
		const atmosphere = new Mesh(new SphereGeometry(100.6, 32, 32), clouds);
		scene.add(earth, atmosphere);

		let disposed = false;
		const loader = new TextureLoader();
		const mobile = canvas.clientWidth < 600;

		// Draw the first texture while its high-resolution counterpart loads.
		function loadMap(
			material: MeshPhongMaterial,
			filename: string,
			detail?: string
		) {
			loader.load("/textures/" + filename, (texture) => {
				if (disposed) {
					texture.dispose();
					return;
				}
				texture.colorSpace = SRGBColorSpace;
				material.map?.dispose();
				material.map = texture;
				material.needsUpdate = true;
				if (detail) loadMap(material, detail);
			});
		}

		loadMap(
			surface,
			mobile ? "map-mobile-high.webp" : "map-desktop-low.webp",
			mobile ? undefined : "map-desktop-high.webp"
		);
		loadMap(
			clouds,
			"clouds-desktop-low.webp",
			mobile ? undefined : "clouds-desktop-high.webp"
		);
		surface.bumpMap = loader.load("/textures/earth-topology.webp");
		surface.bumpScale = 0.5;

		function resize() {
			const width = canvas.clientWidth;
			const height = canvas.clientHeight;
			if (!width || !height) return;
			camera.aspect = width / height;
			camera.updateProjectionMatrix();
			renderer.setPixelRatio(window.devicePixelRatio || 1);
			renderer.setSize(width, height, false);
			updateView();
		}

		function updateView() {
			camera.position.set(0, cameraY, cameraZ);
			starsGeometry.setDrawRange(
				0,
				Math.floor(positions.count * starFraction)
			);
		}

		function draw(delta: number) {
			if (fallback) return;
			updateView();
			earth.rotation.y += (delta * 2 * Math.PI) / earthPeriod;
			atmosphere.rotation.y += (delta * 2 * Math.PI) / cloudPeriod;
			earth.visible = !!surface.map;
			atmosphere.visible = earth.visible && !!clouds.map;
			renderer.render(scene, camera);
		}

		function onContextLost(event: Event) {
			event.preventDefault();
			fallback = true;
		}

		function onContextRestored() {
			fallback = false;
			resize();
		}

		canvas.addEventListener("webglcontextlost", onContextLost);
		canvas.addEventListener("webglcontextrestored", onContextRestored);
		const observer = new ResizeObserver(resize);
		observer.observe(canvas);
		resize();
		const stopRotation = startBackgroundMotion(draw);

		return () => {
			disposed = true;
			stopRotation();
			canvas.removeEventListener("webglcontextlost", onContextLost);
			canvas.removeEventListener(
				"webglcontextrestored",
				onContextRestored
			);
			observer.disconnect();
			starsGeometry.dispose();
			starsMaterial.dispose();
			starTexture.dispose();
			earth.geometry.dispose();
			atmosphere.geometry.dispose();
			surface.map?.dispose();
			surface.bumpMap?.dispose();
			clouds.map?.dispose();
			surface.dispose();
			clouds.dispose();
			renderer.dispose();
		};
	});
</script>

<div class="world" aria-hidden="true" style:--approach={approach}>
	<canvas
		data-wac-motion="globe"
		bind:this={canvas}
		class="absolute inset-0 h-full w-full"
	></canvas>
	{#if fallback}
		<div
			class="horizon"
			style:transform={`translate(-50%, ${66 - 30 * approach - 68 * progress}%) scale(${2.15 - 1.15 * progress})`}
		>
			<div class="map" style:animation-duration={earthPeriod + "s"}></div>
			<div
				class="clouds"
				style:animation-duration={cloudPeriod + "s"}
			></div>
		</div>
	{/if}
</div>

<style>
	.world {
		position: sticky;
		top: 0;
		grid-area: 1 / 1;
		align-self: start;
		height: 100vh;
		height: 100lvh;
		overflow: clip;
		pointer-events: none;
	}

	/* Keep the stats legible when they overlap the horizon on short screens. */
	@media (max-height: 800px) {
		.world {
			opacity: calc(0.45 + 0.55 * var(--approach));
		}
	}

	.horizon {
		position: absolute;
		height: 100%;
		aspect-ratio: 1;
		left: 50%;
		transform-origin: center top;
		border-radius: 50%;
		overflow: hidden;
		background: #07122a;
	}

	.map,
	.clouds {
		position: absolute;
		inset: 0 0 0 -200%;
		background-position: center;
		background-size: auto 100%;
		background-repeat: repeat-x;
		animation: rotate-map linear infinite;
	}

	/* A texture repeats every two globe widths on a layer three widths wide. */
	@keyframes rotate-map {
		from {
			transform: translate3d(0, 0, 0);
		}
		to {
			transform: translate3d(66.66666667%, 0, 0);
		}
	}

	.map {
		background-image: url("/textures/map-mobile-high.webp");
	}

	.clouds {
		background-image: url("/textures/clouds-desktop-low.webp");
	}

	.horizon::after {
		content: "";
		position: absolute;
		inset: 0;
		background: radial-gradient(
			circle at 69% 27%,
			#07102a22,
			#0914319c 48%,
			#010209 75%
		);
	}
</style>
