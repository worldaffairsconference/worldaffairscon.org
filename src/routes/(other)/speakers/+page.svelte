<script lang="ts">
	import BaseAccordion from "$lib/components/BaseAccordion.svelte";
	import { speakers2026 } from "$lib/data/speakers2026";
	import type { Speaker2026 } from "$lib/data/speakers2026";

	const sectionTitles: Record<string, string> = {
		"Keynote Speaker": "Keynote Speakers",
		"Plenary Speaker": "Plenary Speakers"
	};

	const speakerGroups = new Map<string, Speaker2026[]>();
	for (const speaker of speakers2026) {
		const role = speaker.tag || "Plenary Speaker";
		const group = speakerGroups.get(role);
		if (group) group.push(speaker);
		else speakerGroups.set(role, [speaker]);
	}
</script>

<svelte:head>
	<title>2026 Speakers - World Affairs Conference</title>
</svelte:head>

<section class="pt-20 pb-20 md:pt-[7.5rem] lg:pt-36 lg:pb-28">
	<div class="mx-auto max-w-screen-xl px-6 lg:px-16">
		<h1
			class="mt-6 mb-10 text-center text-4xl font-bold tracking-tight text-white md:text-5xl lg:mb-12"
		>
			2026 Speakers
		</h1>

		<div class="space-y-16">
			{#each Array.from(speakerGroups) as [role, speakers]}
				<section>
					<h2
						class="mb-4 text-center text-2xl font-semibold text-white md:mb-8 md:text-3xl"
					>
						{sectionTitles[role] ?? role}
					</h2>

					<div class="grid items-start gap-4 md:grid-cols-2">
						{#each speakers as speaker (speaker.slug)}
							<article
								id={speaker.slug}
								class="scroll-mt-6 rounded-lg border border-zinc-700 bg-zinc-800 px-4 pt-4 sm:px-6 sm:pt-6"
							>
								<div class="flex items-center gap-4 sm:gap-5">
									<img
										src={speaker.image}
										alt={speaker.name}
										width="96"
										height="128"
										loading={role === "Keynote Speaker"
											? "eager"
											: "lazy"}
										class="h-24 w-[4.5rem] shrink-0 rounded-md object-cover object-center sm:h-32 sm:w-24"
									/>
									<div class="min-w-0">
										<h3
											class="w-fit bg-gradient-to-r from-primary to-secondary bg-clip-text text-xl font-semibold leading-tight text-transparent sm:text-2xl"
										>
											{speaker.name}
										</h3>
										<p
											class="mt-1.5 text-base leading-snug text-zinc-300"
										>
											{speaker.title}
										</p>
									</div>
								</div>
								{#if speaker.bio}
									<BaseAccordion
										class="group mt-4 border-t border-zinc-700 sm:mt-5"
									>
										<div
											slot="header"
											class="flex items-center justify-between py-3 text-sm font-medium text-primary hover:underline"
										>
											<span>
												<span class="group-open:hidden"
													>Read more</span
												>
												<span
													class="hidden group-open:inline"
													>Show less</span
												>
												<span class="sr-only">
													about {speaker.name}</span
												>
											</span>
											<svg
												aria-hidden="true"
												class="h-4 w-4 transition-transform duration-300 group-open:rotate-180 motion-reduce:transition-none"
												viewBox="0 0 20 20"
												fill="none"
												stroke="currentColor"
												stroke-width="2"
												stroke-linecap="round"
												stroke-linejoin="round"
											>
												<path d="m4 7 6 6 6-6" />
											</svg>
										</div>
										<p
											slot="content"
											class="pb-5 text-base leading-relaxed text-zinc-300 sm:pb-6"
										>
											{speaker.bio}
										</p>
									</BaseAccordion>
								{/if}
							</article>
						{/each}
					</div>
				</section>
			{/each}
		</div>
	</div>
</section>
