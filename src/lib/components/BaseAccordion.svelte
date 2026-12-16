<script lang="ts">
	import type { HTMLDetailsAttributes } from "svelte/elements";

	interface $$Props extends HTMLDetailsAttributes {
		open?: boolean;
	}

	export let open: $$Props["open"] = false;
</script>

<details bind:open {...$$restProps}>
	<summary class="cursor-pointer">
		<slot name="header" />
	</summary>
	<div class="min-h-0 w-full overflow-hidden">
		<slot name="content" />
	</div>
</details>

<style>
	details > summary {
		list-style: none;
		&::-webkit-details-marker {
			display: none;
		}
	}

	/* Native disclosure keeps the visible and announced state in sync. */
	@media (prefers-reduced-motion: no-preference) {
		@supports (transition-behavior: allow-discrete) {
			details::details-content {
				display: grid;
				grid-template-rows: 0fr;
				transition:
					grid-template-rows 300ms ease,
					content-visibility 300ms allow-discrete;
			}

			details[open]::details-content {
				grid-template-rows: 1fr;
			}
		}
	}
</style>
