<script lang="ts">
	import PageHero from "$lib/components/PageHero.svelte"
	import FeaturedQuote from "$lib/components/FeaturedQuote.svelte"
	import StatsBar from "$lib/components/StatsBar.svelte"
	import TestimonialsFullGrid from "$lib/components/TestimonialsFullGrid.svelte"
	import TestimonialsClients from "$lib/components/TestimonialsClients.svelte"
	import CtaStrip from "$lib/components/CtaStrip.svelte"
	import { testimonials, featuredQuote, initialsFor } from "$lib/testimonials"

	const stats = [
		{ num: "100", suffix: "%", label: "On-Time Delivery" },
		{ num: "4.9", suffix: "/5", label: "Average Client Rating" },
		{ num: "150", suffix: "+", label: "Projects Completed" },
		{ num: "6", suffix: "+", label: "Industries Served" },
	]

	const gridItems = testimonials.map((t) => ({ ...t, initials: initialsFor(t) }))

	const clients = [
		{ src: "/images/clients/stanbic-bank.webp", alt: "Stanbic Bank" },
		{ src: "/images/clients/mtn.webp", alt: "MTN" },
		{ src: "/images/clients/airtel.webp", alt: "Airtel" },
		{ src: "/images/clients/united-nations.webp", alt: "United Nations" },
		{ src: "/images/clients/fao.webp", alt: "FAO" },
		{ src: "/images/clients/nita.webp", alt: "NITA" },
		{ src: "/images/clients/caa.webp", alt: "CAA" },
		{ src: "/images/clients/pwc.webp", alt: "PwC" },
		{ src: "/images/clients/victoria-university.webp", alt: "Victoria University" },
		{ src: "/images/clients/finance-trust-bank.webp", alt: "Finance Trust Bank" },
		{ src: "/images/clients/pride-bank.webp", alt: "Pride Bank" },
		{ src: "/images/clients/ucc.webp", alt: "UCC" },
		{ src: "/images/clients/wilken-telecom.webp", alt: "Wilken Telecom" },
		{ src: "/images/clients/padre-pio.webp", alt: "Padre Pio" },
		{ src: "/images/clients/pmh.webp", alt: "PMH" },
		{ src: "/images/clients/client-1.webp", alt: "Client" },
	]
</script>


<PageHero
	breadcrumb="Testimonials"
	eyebrow="Client Stories"
	title="Voices That<br><em>Define Our Work</em>"
	sub="The measure of our work is not what we say about it, it is what our clients say. Here is what they have shared about their experience working with Enchen Creative Hub." />
<FeaturedQuote
	text={featuredQuote.text}
	name={featuredQuote.name}
	role={featuredQuote.role} />
<!-- <StatsBar {stats} /> -->
<TestimonialsFullGrid items={gridItems} />
<TestimonialsClients {clients} />
<CtaStrip
	eyebrow="Your Turn"
	title="Become Our Next<br><em>Success Story</em>"
	body="Join the growing number of organisations and homeowners who trust Enchen Creative Hub to transform their spaces. Get in touch to begin."
	primaryHref="/contact"
	primaryLabel="Start a Project"
	secondaryHref="/portfolio"
	secondaryLabel="View Our Work" />
