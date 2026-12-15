<script lang="ts">
	import { onMount } from "svelte";
	import { speakers2026 } from "$lib/data/speakers2026";
	import Globe from "./Globe.svelte";
	import Video from "./Video.svelte";

	let lineup: HTMLElement;
	let stage: HTMLDivElement;
	let rail: HTMLOListElement;
	let reducedMotion = false;
	let approach = 0;
	let progress = 0;
	let maxLeft = 0;
	let frame = 0;

	const clamp = (value: number) => Math.min(1, Math.max(0, value));

	function moveBySpeaker(direction: number) {
		const [first, second] = Array.from(rail.children) as HTMLElement[];
		if (!first || !second) return;
		// A click during the glide should take over from the page movement.
		cancelAnimationFrame(frame);
		frame = 0;
		rail.scrollBy({
			left: direction * (second.offsetLeft - first.offsetLeft),
			behavior: reducedMotion ? "auto" : "smooth"
		});
	}

	onMount(() => {
		const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
		const horizontalSpeed = 1.6;
		let start = 0;
		let distance = 0;
		let lastTime = 0;
		let position = 0;
		let target = 0;
		let appliedLeft = 0;
		let mirroredY = -1;
		let movedBeforePin = false;

		// Only animate the row. Wheel, touch and keyboard scrolling belong to the browser.
		function setPosition(left: number) {
			position = left;
			rail.scrollLeft = left;
			appliedLeft = rail.scrollLeft;
			progress = maxLeft ? clamp(left / maxLeft) : 0;
		}

		function glide(time: number) {
			frame = 0;
			// A native horizontal swipe takes over immediately, including its inertial tail.
			if (rail.scrollLeft !== appliedLeft) {
				onRailScroll();
				return;
			}
			const elapsed = Math.max(0, time - lastTime);
			lastTime = time;
			const remaining = target - position;
			if (Math.abs(remaining) < 0.5 || reducedMotion) {
				setPosition(target);
				return;
			}
			setPosition(position + remaining * (1 - Math.exp(-elapsed / 80)));
			frame = requestAnimationFrame(glide);
		}

		function mirrorRailPosition() {
			mirroredY = Math.round(start + progress * distance);
			window.scrollTo({ top: mirroredY, behavior: "instant" });
		}

		function onRailScroll() {
			if (rail.scrollLeft === appliedLeft) return;
			cancelAnimationFrame(frame);
			frame = 0;
			appliedLeft = rail.scrollLeft;
			progress = maxLeft ? clamp(appliedLeft / maxLeft) : 0;
			position = target = progress * maxLeft;
			if (!distance) return;
			// Never move a partly visible section just because someone swiped a portrait.
			movedBeforePin =
				window.scrollY < start || window.scrollY > start + distance;
			if (!movedBeforePin) mirrorRailPosition();
		}

		function onPageScroll() {
			const y = window.scrollY;
			approach = start > 0 ? clamp(y / start) : 1;
			if (!distance || y === mirroredY) return;
			mirroredY = -1;
			if (movedBeforePin) {
				if (y >= start && y <= start + distance) {
					movedBeforePin = false;
					mirrorRailPosition();
					return;
				}
				const bounds = stage.getBoundingClientRect();
				if (bounds.bottom > 0 && bounds.top < window.innerHeight)
					return;
				movedBeforePin = false;
			}
			target = clamp((y - start) / distance) * maxLeft;
			if (!frame && position !== target) {
				lastTime = performance.now();
				frame = requestAnimationFrame(glide);
			}
		}

		function measure() {
			const height = stage.offsetHeight;
			const inset = Math.max(
				0,
				Math.round((window.innerHeight - height) / 2)
			);
			maxLeft = Math.max(0, rail.scrollWidth - rail.clientWidth);
			// Short landscape windows use the native rail so the controls are always reachable.
			distance =
				height <= window.innerHeight
					? Math.round(maxLeft / horizontalSpeed)
					: 0;
			start = Math.round(
				lineup.getBoundingClientRect().top + window.scrollY - inset
			);
			lineup.style.setProperty("--travel", distance + "px");
			stage.style.top = inset + "px";
			mirroredY = -1;
			movedBeforePin = false;
			cancelAnimationFrame(frame);
			frame = 0;
			approach = start > 0 ? clamp(window.scrollY / start) : 1;
			const fraction = distance
				? clamp((window.scrollY - start) / distance)
				: progress;
			target = fraction * maxLeft;
			setPosition(target);
		}

		function updateMotion() {
			reducedMotion = motion.matches;
		}

		updateMotion();
		const observer = new ResizeObserver(measure);
		observer.observe(stage);
		observer.observe(rail);
		if (lineup.previousElementSibling)
			observer.observe(lineup.previousElementSibling);
		if (rail.firstElementChild) observer.observe(rail.firstElementChild);
		measure();
		window.addEventListener("resize", measure);
		window.addEventListener("scroll", onPageScroll, { passive: true });
		rail.addEventListener("scroll", onRailScroll, { passive: true });
		motion.addEventListener("change", updateMotion);

			gradient.addColorStop(0, "rgba(255, 255, 255, 1)");
			gradient.addColorStop(0.4, "rgba(255, 255, 255, 0.8)");
			gradient.addColorStop(1, "rgba(255, 255, 255, 0)");

			context.fillStyle = gradient;
			context.beginPath();
			context.arc(size / 2, size / 2, size / 2, 0, Math.PI * 2);
			context.fill();

			const texture = new Texture(circleCanvas);
			texture.colorSpace = SRGBColorSpace;
			texture.needsUpdate = true;

			return texture;
		};
        // Setup scene
        const scene = new Scene();

		// Setup camera
		camera = new PerspectiveCamera();
		camera.aspect = window.innerWidth / window.innerHeight;
		camera.updateProjectionMatrix();

		camera.position.x = 0;
		camera.position.y = 123;
		camera.position.z = 125;

		scene.add(camera);

		// Lighting
		const ambientLight = new AmbientLight(0xcccccc, 0.01);
		scene.add(ambientLight);

		const pointLight = new PointLight(0xffffff, 1);
		pointLight.position.set(700, 270, 500);
		scene.add(pointLight);

		// Clouds
		const cloudGeometry = new SphereGeometry(100.6, 32, 32);
		const cloudMaterial = new MeshPhongMaterial({
			map: load(
				[
					"./textures/clouds-desktop-low.webp",
					"./textures/clouds-desktop-high.webp"
				],
				[]
			),
			transparent: true,
			opacity: 0.7
		});

		const cloudMesh = new Mesh(cloudGeometry, cloudMaterial);
		scene.add(cloudMesh);

		// Earth
		const earthGeometry = new SphereGeometry(100, 128, 128);

		// const earthTexture = new THREE.TextureLoader().load(
		// 	"./textures/map.webp"
		// );
		// earthTexture.colorSpace = THREE.SRGBColorSpace;

		const earthMaterial = new MeshPhongMaterial({
			map: load(
				[
					"./textures/map-desktop-low.webp",
					"./textures/map-desktop-high.webp"
				],
				["./textures/map-mobile-high.webp"]
			),
			bumpMap: new TextureLoader().load("./textures/earth-topology.webp"),
			bumpScale: 0.5
		});

		earthMaterial.specular = new Color("#021563");
		earthMaterial.shininess = 0;

		const earthMesh = new Mesh(earthGeometry, earthMaterial);
		scene.add(earthMesh);

		// earthMesh.rotateX(degToRad(90));
		// cloudMesh.rotateX(degToRad(90));

		// Stars
		const starsGeometry = new BufferGeometry();
		const starTexture = createCircleTexture();
		const starMaterial = new PointsMaterial({
			color: 0xffffff,
			size: 4,
			map: starTexture,
			transparent: true,
			alphaTest: 0.2,
			depthWrite: false
		});

		const starVertices: number[] = [];

		for (let i = 0; i < TOTAL_STARS; i++) {
			const x = randFloatSpread(500);
			const y = randFloatSpread(500);
			const z = randFloatSpread(200) + (randFloatSpread(1) < -0.1 ? -150 : 350);

			starVertices.push(x, y, z);
		}

		const extraBottomStars = Math.floor(TOTAL_STARS * 0.35);
		for (let i = 0; i < extraBottomStars; i++) {
			const x = randFloatSpread(500);
			const y = -Math.random() * 250;
			const z = randFloatSpread(200) + (randFloatSpread(1) < -0.1 ? -150 : 350);

			starVertices.push(x, y, z);
		}

		starsGeometry.setAttribute(
			"position",
			new Float32BufferAttribute(starVertices, 3)
		);

		const stars = new Points(starsGeometry, starMaterial);
		scene.add(stars);

		// Render loop
		const animate = () => {
			renderer.render(scene, camera);
			requestAnimationFrame(animate);
			earthMesh.rotation.y += 0.0003;
			cloudMesh.rotation.y += 0.0003;
		};

		const createScene = () => {
			renderer = new WebGLRenderer({
				antialias: true,
				canvas: canvasElement,
				alpha: true
			});

			renderer.setClearColor(0x000000, 0);
			renderer.setPixelRatio(
				window.devicePixelRatio ? window.devicePixelRatio : 1
			);
			renderer.setSize(window.innerWidth, window.innerHeight);

			animate();
		};

		createScene();

		const ctx = gsap.context(() => {
			// Timeline for camera movement
			gsap.timeline({
				scrollTrigger: {
					trigger: "#home",
					start: "top top",
					end: "bottom+=1400 center",
					pin: "#home",
					scrub: true
				}
			})
				.to(
					camera.position,
					{
						duration: 1,
						y: 109.5,
						z: 60,
						ease: "power2.out"
					},
					0
				)
				.to(camera.position, {
					delay: 0.5,
					duration: 2.5,
					x: 0,
					y: -65,
					z: 240,
					ease: "sine.out"
				});

			const textTimeline = gsap.timeline({
				scrollTrigger: {
					trigger: "#container",
					start: "top+=320 center",
					end: "top+=2600 center",
					scrub: true
				}
			});

			textTimeline
				.set("#aboutWac", { display: "flex", opacity: 1, y: 0 })
				.to("#aboutWac", { opacity: 1, duration: 0.9 })
				.to("#aboutWac", { opacity: 0, y: -12, duration: 0.45 })
				.set("#aboutWac", { display: "none" })
				.fromTo(
					"#wacStory",
					{ display: "flex", opacity: 0, y: 12 },
					{ opacity: 1, y: 0, duration: 0.35 }
				)
				.to("#wacStory", { opacity: 1, duration: 1.6 })
				.to(
					"#wacStory",
					{ opacity: 0, y: -14, duration: 0.3 },
					">+=0.5"
				)
				.set("#wacStory", { display: "none" })
				.fromTo(
					"#stats",
					{ display: "flex", opacity: 0, y: 10 },
					{ opacity: 1, y: 0, duration: 1.8, delay: 0.2 }
				)
				.to("#stats", { opacity: 1, duration: 1.2 });

			gsap.to(starVertices, {
				scrollTrigger: {
					trigger: "#videoSection",
					start: "top bottom",
					end: "top top",
					scrub: true,
					onUpdate: (self) => {
						// Removing last 10 items from starVertices array on ScrollTrigger on each update
						const starsRendered =
							starVertices.length -
							Math.floor(starVertices.length * self.progress);

						starsGeometry.setAttribute(
							"position",
							new Float32BufferAttribute(
								starVertices.slice(0, starsRendered),
								3
							)
						);
					}
				}
			});
		}, gsapScope);

		loadVideoSection();

		return () => {
			cancelAnimationFrame(frame);
			observer.disconnect();
			window.removeEventListener("resize", measure);
			window.removeEventListener("scroll", onPageScroll);
			rail.removeEventListener("scroll", onRailScroll);
			motion.removeEventListener("change", updateMotion);
		};
	});
</script>

<div id="home" class="relative isolate grid grid-cols-1 bg-zinc-900">
	<Globe {approach} {progress} />
	<div class="relative col-start-1 row-start-1 min-w-0">
		<slot />
<svelte:window on:resize={handleWindowResize} />
<div bind:this={gsapScope} class="bg-zinc-900">
	<section
		class="pt-[10rem] md:pt-44 lg:pt-[13.5rem] text-center relative h-screen"
		id="home"
	>
		<div
			class="absolute w-full h-screen flex justify-center inset-0 -z-50"
			id="container"
		>

			<div
				class="absolute inset-0 w-full h-screen text-left py-12 opacity-0 hidden transition-opacity"
				id="stats"
			>
				<div class="flex flex-col h-full w-full">
					<h2
						class="text-center text-[2.75rem] sm:text-[4.3rem] font-bold text-white tracking-tight mb-8"
					>
						WAC 2026 Speakers
					</h2>

		<section
			id="speakers"
			bind:this={lineup}
			aria-labelledby="lineup-title"
		>
			<div class="stage" bind:this={stage}>
				<h2
					id="lineup-title"
					class="text-center text-[2.75rem] sm:text-[4.3rem] font-bold text-white tracking-tight mb-8"
				>
					WAC 2026 Speakers
				</h2>

				<ol class="rail" bind:this={rail}>
					{#each speakers2026 as speaker (speaker.slug)}
						<li>
							<a
								href={`/speakers#${speaker.slug}`}
								class="profile group relative block overflow-hidden rounded-md text-left focus-visible:outline-secondary"
							>
								<img
									src={speaker.image}
									alt=""
									width="320"
									height="400"
									decoding="async"
									class="h-full w-full object-cover"
								/>
								<div
									class="absolute bottom-0 flex min-h-[7.25rem] w-full items-center bg-zinc-900/30 px-3 py-3 backdrop-blur-[8px] sm:px-5"
								>
									<div>
										<h3
											class="mb-[0.075rem] font-semibold tracking-tight text-white group-hover:underline"
										>
											{speaker.name}
										</h3>
										<p class="text-xs text-zinc-200">
											{speaker.title}
										</p>
									</div>
								</div>
								<span
									class="absolute top-3 left-3 rounded-md bg-zinc-900/50 p-2 font-sans text-xs text-white"
								>
									{speaker.tag || "Plenary Speaker"}
								</span>
							</a>
						</li>
					{/each}
				</ol>
				<div class="controls mt-6 flex justify-center gap-1">
					{#each [-1, 1] as direction}
						<button
							type="button"
							class="text-[1.15rem] sm:text-[1.45rem] w-12 h-12 sm:w-16 sm:h-16 p-1.5 rounded-full bg-black text-white enabled:hover:bg-white enabled:hover:text-black transition-colors duration-150 ease-in disabled:opacity-50"
							aria-label={direction < 0
								? "Previous speaker"
								: "Next speaker"}
							disabled={direction < 0
								? progress <= 0
								: progress >= 1}
							on:click={() => moveBySpeaker(direction)}
						>
							<i
								class="fa-solid {direction < 0
									? 'fa-arrow-left'
									: 'fa-arrow-right'}"
								aria-hidden="true"
							></i>
						</button>
					{/each}
				</div>
			</div>
		</section>

		<Video />
	</div>
</div>

<style>
	#speakers {
		--gutter: max(1.5rem, 5vw, (100vw - 80rem) / 2);
	}

	#speakers::after {
		content: "";
		display: block;
		height: var(--travel, 0px);
	}

	.stage {
		position: sticky;
	}

	.rail {
		display: flex;
		gap: clamp(0.875rem, 1.5vw, 1.5rem);
		padding: 0.25rem var(--gutter);
		scroll-padding-inline: var(--gutter);
		overflow-x: auto;
		overscroll-behavior-x: contain;
		scrollbar-width: none;
	}

	.rail::-webkit-scrollbar {
		display: none;
	}

	.rail li {
		flex: 0 0 clamp(15.5rem, 21vw, 19rem);
		max-width: 78vw;
	}

	.profile {
		height: clamp(19rem, 52svh, 34rem);
	}

	@media (max-height: 620px) {
		.profile {
			height: clamp(13rem, 56svh, 19rem);
		}

		.stage h2 {
			font-size: 1.625rem;
			line-height: 1.2;
			margin-bottom: 0.75rem;
		}

		.controls {
			margin-top: 0.75rem;
		}

		.controls button {
			width: 2.75rem;
			height: 2.75rem;
		}
	}
</style>
