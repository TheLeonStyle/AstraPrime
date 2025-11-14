<script>
	import { activeCallback } from '$lib/stores';

	import '$scss/styles.scss';

	import Header from '$components/Header.svelte';
	import Mobnav from '$components/Mobnav.svelte';
	import Intro from '$components/Intro.svelte';
	import Services from '$components/Services.svelte';
	import Prices from '$components/Prices.svelte';
	import Feedback from '$components/Feedback.svelte';
	import Reviews from '$components/Reviews.svelte';
	import Footer from '$components/Footer.svelte';
	import Callback from '$components/Callback.svelte';
</script>

<Header />
<main>
	<Mobnav />
	<Intro />
	<Services />
	<Prices />
	<Feedback />
	<Reviews />
	{#if $activeCallback}
		<Callback />
	{/if}
</main>
<Footer />
