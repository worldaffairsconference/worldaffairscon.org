<script lang="ts">
	import { onMount } from "svelte";
	import { page } from "$app/stores";
	import { PUBLIC_DEPLOY_PRIME_URL } from "$env/static/public";
	import "./global.css";

	onMount(() => {
		// The team page already requests every portrait in its markup.
		if ($page.route.id === "/(other)/team") return;

		const portraits = import.meta.glob<string>("../lib/assets/images/team/*.jpg", {
			eager: true,
			import: "default"
		});
		for (const src of Object.values(portraits)) {
			const portrait = new Image();
			portrait.setAttribute("fetchpriority", "low");
			portrait.src = src;
		}
	});
</script>

<svelte:head>
	<meta
		property="og:image"
		content="{PUBLIC_DEPLOY_PRIME_URL}/page-previews/page-preview{$page.url.pathname.replaceAll(
			'/',
			'-'
		)}.png"
	/>
	<title>World Affairs Conference</title>
</svelte:head>

<slot />
