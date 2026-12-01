/**
 * Single source of truth for client testimonials, used by the home page
 * (HomeTestimonials) and the testimonials page (FeaturedQuote + TestimonialsFullGrid).
 *
 * Anonymised entries use a role or descriptor as `name` and set `anonymous: true`.
 * `excerpt` is a shortened cut of `body` (same words, no additions) for the home page cards.
 */
export type Testimonial = {
	name: string;
	role: string;
	body: string;
	excerpt: string;
	anonymous?: boolean;
	/** Shown on the home page */
	featuredOnHome?: boolean;
};

export const testimonials: Testimonial[] = [
	{
		name: 'Chief Executive Officer',
		role: 'Telecommunications Company',
		anonymous: true,
		featuredOnHome: true,
		body: 'Enchen delivered our new headquarters on time, within budget, and beyond expectation. They handled every complexity with calm professionalism. The result is a space that our board, our staff, and our clients all comment on every single time they visit. I would not hesitate to recommend them to any serious organisation.',
		excerpt: 'Enchen delivered our new headquarters on time, within budget, and beyond expectation. I would not hesitate to recommend them to any serious organisation.',
	},
	{
		name: 'Private Client',
		role: 'Residential Project',
		anonymous: true,
		body: 'Working with Enchen was a revelation. From the very first meeting, it was clear they genuinely cared about understanding what we wanted our home to feel like, not just what we wanted it to look like. The result is a home that feels perfectly designed for us. We are constantly receiving compliments from guests.',
		excerpt: 'From the very first meeting, it was clear they genuinely cared about understanding what we wanted our home to feel like, not just what we wanted it to look like.',
	},
	{
		name: 'Sarah Nakigozi',
		role: 'Director, Nakigozi Property Development',
		featuredOnHome: true,
		body: 'The 3D visualisations Enchen produced for our development were extraordinary. They allowed us to make confident decisions about design long before construction began, and they made our sales presentations significantly more compelling. Revenue from pre-sales was up 40% compared to our previous project. A genuinely transformative service.',
		excerpt: 'The 3D visualisations Enchen produced for our development were extraordinary. They allowed us to make confident decisions about design long before construction began.',
	},
	{
		name: 'Robert Ssebayiga',
		role: 'Managing Director, Victoria Group',
		featuredOnHome: true,
		body: 'We engaged Enchen to redesign our regional office ahead of a major expansion. They not only delivered a space we are proud of, they helped us think more carefully about how our physical environment reflects our brand and supports our culture. The project management was flawless. Every deadline met, every decision documented.',
		excerpt: 'They helped us think more carefully about how our physical environment reflects our brand and supports our culture. The project management was flawless.',
	},
	{
		name: 'Fatima Hassan',
		role: 'Owner, The Kololo Boutique Hotel',
		body: 'Enchen transformed our boutique hotel lobby from a forgettable arrival experience into a true destination. Guests now specifically comment on the lobby in their reviews, it has become part of our brand identity. The team understood the hospitality brief intuitively, and the level of detail in the execution is remarkable.',
		excerpt: 'Enchen transformed our boutique hotel lobby from a forgettable arrival experience into a true destination.',
	},
	{
		name: 'Head of Operations',
		role: 'Regional Financial Services Group',
		anonymous: true,
		body: 'I have worked with design firms across three countries, and Enchen compares very favourably with any of them. Their approach is genuinely collaborative, they listen carefully, they challenge constructively, and they deliver with precision. Our new regional headquarters has made a real difference to how we attract and retain talent.',
		excerpt: 'Their approach is genuinely collaborative, they listen carefully, they challenge constructively, and they deliver with precision.',
	},
];

/** The large pull-quote at the top of the testimonials page (same client as the first entry). */
export const featuredQuote = {
	text: 'Enchen did not just redesign our office, they transformed how our entire team feels about coming to work. The space they created communicates exactly who we are as a company. It is simply exceptional.',
	name: testimonials[0].name,
	role: testimonials[0].role,
};

export const homeTestimonials = testimonials.filter((t) => t.featuredOnHome);

/** Avatar initials: from the person's name, or a neutral mark for anonymised clients. */
export function initialsFor(t: Testimonial): string {
	if (t.anonymous) return '—';
	return t.name
		.split(' ')
		.map((w) => w[0])
		.join('')
		.slice(0, 2)
		.toUpperCase();
}
