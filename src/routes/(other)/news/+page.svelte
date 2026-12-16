<script lang="ts">
	import LargeAccordion from "$lib/components/LargeAccordion.svelte";

	const notices = [
		{
			title: "Personal Belongings",
			body: "Please keep all personal belongings with you at all times. While we will do our best to support lost-and-found efforts, WAC cannot accept responsibility for lost, misplaced, or unattended items."
		},
		{
			title: "Help Us Keep WAC Eco-Friendly",
			body: "Please bring a reusable water bottle to reduce single-use waste. Refill stations will be available throughout the venue. Look for signage and announcements throughout the event with tips on reducing waste and staying sustainable."
		},
		{
			title: "Coxford Lecture Pre-WAC Event",
			body: "Open to Year 11 and 12 students at UCC, the Coxford Lecture presented by WAC will feature Trevor Young ’02 from 1:45 to 3:00 p.m. on February 24, 2026. Shaped by six years as an officer in the Canadian Armed Forces and as a graduate of Yale University and the University of Toronto, Captain Young brings both practical and academic expertise to the timely topic of Arctic sovereignty."
		},
		{
			title: "WAC Merch and Promotions",
			body: "Merch, books, and other items will be available for purchase only in person at WAC. More details will follow on the day of WAC."
		}
	];
</script>

<svelte:head>
	<title>News - World Affairs Conference</title>
</svelte:head>

<section class="pt-20 pb-20 md:pt-[7.5rem] lg:pt-36 lg:pb-28">
	<div class="mx-auto max-w-screen-xl px-6 lg:px-16">
		<h1
			class="mt-6 mb-10 text-center text-4xl font-bold tracking-tight text-white md:text-5xl lg:mb-12"
		>
			News
		</h1>

		<div class="mx-auto flex max-w-4xl flex-col gap-4">
			{#each notices as notice (notice.title)}
				<LargeAccordion header={notice.title} accent>
					<p
						class="text-lg leading-relaxed text-zinc-200 sm:pl-14 sm:pr-4"
					>
						{notice.body}
					</p>
				</LargeAccordion>
			{/each}
		</div>
	</div>
</section>
