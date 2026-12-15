<script lang="ts">
	import Tooltip from "$lib/components/Tooltip.svelte";
	import ScrollAnimations from "./ScrollAnimations.svelte";

	const today = new Date();
	const conferenceDate = Date.UTC(2027, 2, 4);
	const currentDate = Date.UTC(
		today.getFullYear(),
		today.getMonth(),
		today.getDate()
	);
	const daysUntilConference = (conferenceDate - currentDate) / 86400000;
</script>

<ScrollAnimations>
	<section
		id="homeHero"
		class="pt-[4rem] md:pt-[6rem] text-center flex flex-col items-center min-h-[100svh] w-full pb-16 font-sans"
	>
		<div class="w-5/6 mx-auto">
			<h2
				class="text-[1.4rem] sm:text-[1.6rem] lg:text-[1.9rem] uppercase mb-2.5 lg:mb-3.5 text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary px-3"
			>
				<span>Chase the Change</span>
			</h2>
			<h1
				class="text-[3rem] leading-none sm:text-6xl lg:text-[5.5rem] text-white font-bold mb-0 lg:mb-1 tracking-[-0.03em]"
			>
				World Affairs Conference
			</h1>
			<p
				class="text-zinc-400 text-base lg:text-[1.3rem] mb-3.5 md:px-32 lg:px-48"
			>
				<em
					>North America's largest and Canada's oldest annual
					student-run current events conference.</em
				>
			</p>
		</div>
		const timeDifference = targetDate.getTime() - currentDate.getTime();

		const localTimeOffset = currentDate.getTimezoneOffset() * 60 * 1000;
		const adjustedDaysDifference =
			(timeDifference + localTimeOffset) / (1000 * 60 * 60 * 24);

		return Math.floor(adjustedDaysDifference);
	};

	const timeUntilConference = calculateDaysUntilDate(new Date(2027, 2, 4)); // Note: the months are zero-indexed. Change when the date is confirmed
</script>

<section
	class="pt-[4rem] md:pt-[6rem] text-center flex flex-col items-center h-screen w-screen absolute inset-0 z-20"
>
	<div class="w-5/6 mx-auto">
		<h2
			class="text-[1.4rem] sm:text-[1.6rem] lg:text-[1.9rem] uppercase mb-3 mt-2 lg:mb-6 text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary px-3"
		>
			<span>Chase the Change</span>
		</h2>
		<h1
			class="text-[3rem] leading-none sm:text-6xl lg:text-[5.5rem] text-white font-bold mb-0 lg:mb-1 tracking-[-0.03em]"
		>
			World Affairs Conference
		</h1>
		<p
			class="text-[#b8b8c0] text-md lg:text-[1.25rem] mb-3 lg:mb-7 md:px-32 lg:px-24"
		>
			<em>North America's largest and Canada's oldest annual
			student-run current events conference.</em> 
		</p>
	</div>

	<div id="statsSection" class="w-full mb-3 lg:mb-9 text-center">
		<h2
			class="text-transparent text-2xl sm:text-4xl font-bold mb-3 bg-clip-text bg-gradient-to-br from-white to-secondary"
		>
			WAC has reached
		</h2>
		<span class="text-white text-lg md:text-2xl glow">10k+ students</span>
		<span class="text-secondary mx-2">・</span>
		<span class="text-white text-lg md:text-2xl glow">80+ schools</span>
		<span class="text-secondary mx-2">・</span>
		<span class="text-white text-lg md:text-2xl glow">35+ countries</span>
	</div>

	{#if !user}
		<!-- <a
			class="text-sm lg:hidden gap-2 bg-gradient-to-r from-primary to-secondary rounded-full px-10 py-[0.75rem] text-white hover:brightness-[1.08] transition-all"
			href="/signin"
		>
			<span>Register</span>
			<span>|</span>
			<span>Login</span>
		</a> -->
	{/if}

	<div class="flex gap-2 text-lg sm:text-xl lg:text-2xl">
		<a
			class="text-primary"
			href="https://www.instagram.com/WorldAffairsCon"
			target="_blank"
			rel="noopener noreferrer">#RollWAC</a
		>
		<div class="text-secondary cursor-pointer">
			・ <Tooltip
				text={`${timeUntilConference} days away`}
				placement="right"
			>
				March 4th, 2027
			</Tooltip>
		</div>
	</div>
</section>

<ScrollAnimations />
<!-- <AnnouncementBanner /> -->

		<div class="flex gap-2 mb-6 text-lg sm:text-xl lg:text-2xl">
			<a
				class="text-primary"
				href="https://www.instagram.com/WorldAffairsCon"
				target="_blank"
				rel="noopener noreferrer">#RollWAC</a
			>
			<div class="text-secondary cursor-pointer">
				・ <Tooltip
					text={`${daysUntilConference} days away`}
					placement="right"
				>
					<time datetime="2027-03-04">March 4th, 2027</time>
				</Tooltip>
			</div>
		</div>

		<div id="statsSection" class="w-full text-center">
			<h2
				class="text-transparent text-2xl sm:text-4xl font-bold mb-4 bg-clip-text bg-gradient-to-br from-white to-secondary"
			>
				WAC has reached
			</h2>
			<span class="text-white text-lg md:text-2xl glow"
				>10k+ students</span
			>
			<span class="text-secondary mx-2">・</span>
			<span class="text-white text-lg md:text-2xl glow">80+ schools</span>
			<span class="text-secondary mx-2">・</span>
			<span class="text-white text-lg md:text-2xl glow"
				>35+ countries</span
			>
		</div>
	</section>
</ScrollAnimations>

<style>
	.glow {
		text-shadow:
			0 0 10px rgba(255, 255, 255, 0.8),
			0 0 20px rgba(255, 255, 255, 0.6),
			0 0 30px rgba(255, 255, 255, 0.4);
		transition: text-shadow 0.3s ease-in-out;
	}

	.glow:hover {
		text-shadow:
			0 0 15px rgba(255, 255, 255, 1),
			0 0 25px rgba(255, 255, 255, 0.8),
			0 0 35px rgba(255, 255, 255, 0.6);
	}
	@media (max-width: 520px) {
		#homeHero h1 {
			font-size: min(3rem, 13.5vw);
		}

		#statsSection span {
			font-size: min(1.125rem, 3.8vw);
			margin-inline: 0;
		}
	}
</style>
