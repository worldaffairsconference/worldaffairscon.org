<script lang="ts">
	// Student portraits, grouped in the same department order as the roster below.
	// Keep the WAC logo as the placeholder for students without a portrait.
	import wacWSmall from "$lib/assets/images/team/wac_w_small.jpg";
	import wacWLarge from "$lib/assets/images/team/wac_w_large.jpg";

	//Chairs
	import edmondShen from "$lib/assets/images/team/edmond_shen.jpg";
	import anaLuisa from "$lib/assets/images/team/ana_luisa.jpg";
	import aariKhasgiwale from "$lib/assets/images/team/aari_khasgiwale.jpg";
	import joannaGao from "$lib/assets/images/team/joanna_gao.jpg";
	//Prince
	import princeZhang from "$lib/assets/images/team/prince_zhang.jpg";

	// Tech Directors
	import haoyueChu from "$lib/assets/images/team/haoyue_chu.jpg";
	import estherTimsit from "$lib/assets/images/team/Esther_Timsit.jpg";

	// Internal Affairs
	import nikhilGupta from "$lib/assets/images/team/nikhil_gupta.jpg";
	import miaBerco from "$lib/assets/images/team/mia_berco.jpg";

	// Plenaries Directors
	import titoluwaMaxwell from "$lib/assets/images/team/titoluwa_maxwell.jpg";

	// Marketing Directors
	import timothyGu from "$lib/assets/images/team/Timothy_Gu.jpg";
	import jenelleZhang from "$lib/assets/images/team/jenelle_zhang.jpg";
	import kimiZhao from "$lib/assets/images/team/kimi_zhao.jpg";

	// Programs Directors
	import haoyunZhao from "$lib/assets/images/team/Haoyun_Zhao.jpg";
	import ariaMiletin from "$lib/assets/images/team/aria_miletin.jpg";

	// Design Directors
	import mathisLeveson from "$lib/assets/images/team/mathis_leveson.jpg";
	import maddyAustin from "$lib/assets/images/team/Maddy_Austin.jpg";

	// Innovation Directors
	import rohanGupta from "$lib/assets/images/team/rohan_gupta.jpg";

	// Technology Exec
	import anthonyGong from "$lib/assets/images/team/Anthony_Gong.jpg";
	import christanWong from "$lib/assets/images/team/Christan_Wong.jpg";
	import williamShi from "$lib/assets/images/team/William_Shi.jpg";
	import vivienneLi from "$lib/assets/images/team/Vivienne_Li.jpg";

	// IA Exec
	import chenLin from "$lib/assets/images/team/Chen_Lin.jpg";
	import alexanderZhang from "$lib/assets/images/team/Alexander_Zhang.jpg";

	// Plenaries Exec
	import joshVandermeer from "$lib/assets/images/team/Josh_Vandermeer.jpg";
	import charlesPatel from "$lib/assets/images/team/Charles_Patel.jpg";
	import quinnLuong from "$lib/assets/images/team/Quinn_Luong.jpg";
	import haimJoshi from "$lib/assets/images/team/Haim_Joshi.jpg";
	import nilsLeipertz from "$lib/assets/images/team/Nils_Leipertz.jpg";
	import naomiNoble from "$lib/assets/images/team/Naomi_Noble.jpg";
	import graceNewton from "$lib/assets/images/team/Grace_Newton.jpg";
	import miaXu from "$lib/assets/images/team/Mia_Xu.jpg";
	import kayaPan from "$lib/assets/images/team/Kaya_Pan.jpg";

	// Marketing Exec
	import jamesKim from "$lib/assets/images/team/James_Kim.jpg";
	import monifeOsibajo from "$lib/assets/images/team/Monife_Osibajo.jpg";
	import jerryPang from "$lib/assets/images/team/Jerry_Pang.jpg";
	import nikitaSane from "$lib/assets/images/team/Nikita_Sane.jpg";
	import lucasChen from "$lib/assets/images/team/Lucas_Chen.jpg";
	import evaZolfagari from "$lib/assets/images/team/Eva_Zolfagari.jpg";
	import georgeLyu from "$lib/assets/images/team/George_Lyu.jpg";

	// Programs Exec
	import quinnBurrison from "$lib/assets/images/team/Quinn_Burrison.jpg";

	// Production 
	import ciciXu from "$lib/assets/images/team/Cici_Xu.jpg";
	import leilaPopatia from "$lib/assets/images/team/Leila_Popatia.jpg";

	// AV
	import rogerZhu from "$lib/assets/images/team/roger_zhu.jpg";
	import carlosWan from "$lib/assets/images/team/Carlos_Wan.jpg";

	// Design Exec
	import danielAlbornoz from "$lib/assets/images/team/Daniel_Albornoz.jpg";
	import ciciZhang from "$lib/assets/images/team/Cici_Zhang.jpg";
	import jolyneLi from "$lib/assets/images/team/Jolyne_Li.jpg";
	import arjunBakshi from "$lib/assets/images/team/Arjun_Bakshi.jpg";
	import emilyBuwalda from "$lib/assets/images/team/Emily_Buwalda.jpg";
	import danielHan from "$lib/assets/images/team/Daniel_Han.jpg";

	// Innovation Exec
	import ferrariZhang from "$lib/assets/images/team/Ferrari_Zhang.jpg";
	import danielZha from "$lib/assets/images/team/Daniel_Zha.jpg";
	import christianKarstoff from "$lib/assets/images/team/Christian_Karstoff.jpg";
	import spencerIvers from "$lib/assets/images/team/Spencer_Ivers.jpg";

	// Faculty chairs
	import suzanneMonir from "$lib/assets/images/team/suzanne_monir.jpg";
	import alvinJugoon from "$lib/assets/images/team/alvin_jugoon.jpg";
	import tracyDalgdish from "$lib/assets/images/team/tracy_dalgdish.jpg";
	import jarrodBaker from "$lib/assets/images/team/jarrod_baker.jpg";

	interface TeamMember {
		name: string;
		position: string;
		image: string;
	}

	const chairs: TeamMember[] = [
		// Chairs
		{
			name: "Edmond Shen",
			position: "Executive Chair",
			image: edmondShen
		},
		{
			name: "Aari Khasgiwale",
			position: "Executive Chair",
			image: aariKhasgiwale
		},
		{
			name: "Joanna Gao",
			position: "Executive Chair",
			image: joannaGao
		},
				{
			name: "Ana Luisa Brito Pound",
			position: "Executive Chair",
			image: anaLuisa
		},
	];

	const executives: TeamMember[] = [
		// Technology
		{
			name: "Prince Zhang",
			position: "Director of Technology",
			image: princeZhang
		},
		{
			name: "Haoyue Chu",
			position: "Director of Technology",
			image: haoyueChu
		},
		{
			name: "Esther Timsit",
			position: "Director of Technology",
			image: estherTimsit
		},

		// Internal Affairs
		{
			name: "Nikhil Gupta",
			position: "Director of Internal Affairs",
			image: nikhilGupta
		},
		{
			name: "Mia Berco",
			position: "Director of Internal Affairs",
			image: miaBerco
		},

		// Plenaries & Keynotes
		{
			name: "Justin Chan",
			position: "Director of Plenaries & Keynotes",
			image: wacWLarge
		},
		{
			name: "Titoluwa Maxwell",
			position: "Director of Plenaries & Keynotes",
			image: titoluwaMaxwell
		},

		// Marketing
		{
			name: "Timothy Gu",
			position: "Director of Marketing",
			image: timothyGu
		},
		{
			name: "Jenelle Zhang",
			position: "Director of Marketing",
			image: jenelleZhang
		},
		{
			name: "Kimi Zhao",
			position: "Director of Marketing",
			image: kimiZhao
		},

		// Programs & Events
		{
			name: "Haoyun Zhao",
			position: "Director of Programs & Events",
			image: haoyunZhao
		},
		{
			name: "Aria Miletin",
			position: "Director of Programs & Events",
			image: ariaMiletin
		},

		// Design & Production
		{
			name: "Mathis Leveson",
			position: "Director of Design & Production",
			image: mathisLeveson
		},
		{
			name: "Maddy Austin",
			position: "Director of Design & Production",
			image: maddyAustin
		},

		// Innovation
		{
			name: "Rohan Gupta",
			position: "Director of Innovation",
			image: rohanGupta
		}
	];

	const seniorTeam: TeamMember[] = [
		// Technology
		{
			name: "Anthony Gong",
			position: "Technology Executive",
			image: anthonyGong
		},		
		{
			name: "Christan Wong",
			position: "Technology Executive",
			image: christanWong
		},
		{
			name: "William Shi",
			position: "Technology Executive",
			image: williamShi
		},		
		{
			name: "Vivienne Li",
			position: "Technology Executive",
			image: vivienneLi
		},

		// Internal Affairs
		{
			name: "Chen Lin",
			position: "Internal Affairs Executive",
			image: chenLin
		},
		{
			name: "Alexander Zhang",
			position: "Internal Affairs Executive",
			image: alexanderZhang
		},

		// Plenaries & Keynotes
		{
			name: "Josh Vandermeer",
			position: "Plenary Executive",
			image: joshVandermeer
		},
		{
			name: "Kaya Pan",
			position: "Plenary Executive",
			image: kayaPan
		},
		{
			name: "Charles Patel",
			position: "Plenary Executive",
			image: charlesPatel
		},
		{
			name: "Quinn Luong",
			position: "Plenary Executive",
			image: quinnLuong
		},
		{
			name: "Haim Joshi",
			position: "Plenary Executive",
			image: haimJoshi
		},
		{
			name: "Mia Xu",
			position: "Plenary Executive",
			image: miaXu
		},
		{
			name: "Nils Leipertz",
			position: "Plenary Executive",
			image: nilsLeipertz
		},
		{
			name: "Naomi Noble",
			position: "Plenary Executive",
			image: naomiNoble
		},
		{
			name: "Grace Newton",
			position: "Plenary Executive",
			image: graceNewton
		},

		// Marketing
		{
			name: "James Kim",
			position: "Marketing Executive",
			image: jamesKim
		},
		{
			name: "Monife Osibajo",
			position: "Marketing Executive",
			image: monifeOsibajo
		},
		{
			name: "Jerry Pang",
			position: "Marketing Executive",
			image: jerryPang
		},
		{
			name: "Andrew Adair",
			position: "Marketing Executive",
			image: wacWSmall
		},
		{
			name: "Nikita Sane",
			position: "Marketing Executive",
			image: nikitaSane
		},
		{
			name: "Lucas Chen",
			position: "Marketing Executive",
			image: lucasChen
		},
		{
			name: "Eva Zolfagari",
			position: "Marketing Executive",
			image: evaZolfagari
		},
		{
			name: "George Lyu",
			position: "Marketing Executive",
			image: georgeLyu
		},

		// Programs & Events
		{
			name: "Quinn Burrison",
			position: "Programs Executive",
			image: quinnBurrison
		},

		// Production
		{
			name: "Daniel Han",
			position: "Production Executive",
			image: danielHan
		},
		{
			name: "Cici Xu",
			position: "Production Executive",
			image: ciciXu
		},
		{
			name: "Leila Popatia",
			position: "Production Executive",
			image: leilaPopatia
		},

		// Audio-Visual
		{
			name: "Roger Zhu",
			position: "Audio-Visual Executive",
			image: rogerZhu
		},
		{
			name: "Timmy Zhang",
			position: "Audio-Visual Executive",
			image: wacWSmall
		},
		{
			name: "Carlos Wan",
			position: "Audio-Visual Executive",
			image: carlosWan
		},

		// Design
		{
			name: "Daniel Albornoz",
			position: "Design Executive",
			image: danielAlbornoz
		},
		{
			name: "Cici Zhang",
			position: "Design Executive",
			image: ciciZhang
		},
		{
			name: "Jolyne Li",
			position: "Design Executive",
			image: jolyneLi
		},
		{
			name: "Arjun Bakshi",
			position: "Design Executive",
			image: arjunBakshi
		},
		{
			name: "Emily Buwalda",
			position: "Design Executive",
			image: emilyBuwalda
		},
		{
			name: "Nika Dumic",
			position: "Design Executive",
			image: wacWSmall
		},

		// Innovation
		{
			name: "Ferrari Zhang",
			position: "Innovation Executive",
			image: ferrariZhang
		},
		{
			name: "Daniel Zha",
			position: "Innovation Executive",
			image: danielZha
		},
		{
			name: "Christian Karstoff",
			position: "Innovation Executive",
			image: christianKarstoff
		},
		{
			name: "Spencer Ivers",
			position: "Innovation Executive",
			image: spencerIvers
		}
	];

	const facultyChairs: TeamMember[] = [
		{
			name: "Suzanne Monir",
			position: "Faculty Chair",
			image: suzanneMonir
		},
		{
			name: "Alvin Jugoon",
			position: "Faculty Chair",
			image: alvinJugoon
		},
		{
			name: "Jarrod Baker",
			position: "Faculty Chair",
			image: jarrodBaker
		},
		{
			name: "Tracy Dalglish",
			position: "Faculty Chair",
			image: tracyDalgdish
		}
	];
</script>

<svelte:head>
	<title>Team - World Affairs Conference</title>
</svelte:head>

<section class="pt-[5rem] md:pt-[7.5rem] lg:pt-[9rem] pb-[5rem] lg:pb-[7rem]">
	<div class="mb-10 lg:mb-20 mt-6 text-center">
		<h3 class="mb-1 md:mb-2 block md:text-lg font-semibold text-primary">
			Team
		</h3>
		<h1 class="font-bold text-white text-4xl md:text-5xl tracking-tight">
			WAC 2026 Team
		</h1>
	</div>

	<div class="px-6 mx-auto max-w-screen-lg flex flex-col gap-16">
		<div>
			<h2
				class="mb-7 md:mb-10 text-center text-3xl sm:text-4xl font-bold tracking-tight text-white"
			>
				Chairs
			</h2>

			<div
				class="grid gap-5 sm:gap-7 lg:gap-10 mx-auto sm:grid-cols-2 lg:grid-cols-4"
			>
				{#each chairs as member}
					<div>
						<div
							class="relative pb-56 mb-4 rounded-md overflow-hidden shadow lg:pb-64"
						>
							<img
								class="absolute object-cover w-full h-full"
								src={member.image} decoding="async"
								alt="{member.name} Headshot"
							/>
						</div>
						<div class="flex flex-col sm:text-center">
							<p class="text-xl font-bold text-white">
								{member.name}
							</p>
							<p class="mb-5 text-sm text-zinc-400">
								{member.position}
							</p>
						</div>
					</div>
				{/each}
			</div>
		</div>

		<div>
			<h2
				class="mb-7 md:mb-10 text-center text-3xl sm:text-4xl font-bold tracking-tight text-white"
			>
				Directors
			</h2>

			<div
				class="grid gap-5 sm:gap-7 lg:gap-10 mx-auto sm:grid-cols-2 lg:grid-cols-4"
			>
				{#each executives as member}
					<div>
						<div
							class="relative pb-56 mb-4 rounded-md overflow-hidden shadow lg:pb-64"
						>
							<img
								class="absolute object-cover w-full h-full"
								src={member.image} decoding="async"
								alt="{member.name} Headshot"
							/>
						</div>
						<div class="flex flex-col sm:text-center">
							<p class="text-xl font-bold text-white">
								{member.name}
							</p>
							<p class="mb-5 text-sm text-zinc-400">
								{#if member.name === "Prince Zhang"}
        							Assistant Chair<br />
    							{/if}
								{member.position}
							</p>
						</div>
					</div>
				{/each}
			</div>
		</div>

		<div
			class="px-6 mt-16 sm:max-w-xl md:max-w-full lg:max-w-screen-xl md:px-24 lg:px-8"
		>
			<h2
				class="mb-7 md:mb-10 text-center text-3xl sm:text-4xl font-bold tracking-tight text-white"
			>
				Senior Team
			</h2>
			<div
				class="grid gap-5 sm:gap-7 lg:gap-10 row-gap-8 mx-auto sm:row-gap-10 sm:grid-cols-2 lg:grid-cols-3"
			>
				{#each seniorTeam as member}
					<div class="flex">
						<img
							class="object-cover w-20 h-20 mr-4 rounded-full shadow"
							src={member.image} decoding="async"
							alt="Person"
						/>
						<div class="flex flex-col justify-center">
							<p class="text-lg font-bold text-white">
								{member.name}
							</p>
							<p class="text-sm text-zinc-400">
								{member.position}
							</p>
						</div>
					</div>
				{/each}
			</div>
		</div>
		<div
			class="px-6 mt-16 sm:max-w-xl md:max-w-full lg:max-w-screen-xl md:px-24 lg:px-8"
		>
			<h2
				class="mb-7 md:mb-10 text-center text-3xl sm:text-4xl font-bold tracking-tight text-white"
			>
				Faculty Chairs
			</h2>
			<div
				class="grid gap-5 sm:gap-7 lg:gap-10 row-gap-8 mx-auto sm:row-gap-10 sm:grid-cols-2 lg:grid-cols-3"
			>
				{#each facultyChairs as member}
					<div class="flex">
						<img
							class="object-cover w-20 h-20 mr-4 rounded-full shadow"
							src={member.image} decoding="async"
							alt="Person"
						/>
						<div class="flex flex-col justify-center">
							<p class="text-lg font-bold text-white">
								{member.name}
							</p>
						</div>
					</div>
				{/each}
			</div>
		</div>
	</div>

	<p
		class="text-sm text-zinc-400"
		style="width: 52%; text-align:center; margin: auto; margin-top: 50px;"
	>
		Please note that all profile materials, images, and multimedia of the
		World Affairs Conference (WAC) are the property of the respective
		members and are used on this site with their permission, and the
		profiles of the Organizing Committee members displayed on this page are
		listed in order of rank, followed by alphabetical order of last names
		within each rank category.
	</p>
</section>
