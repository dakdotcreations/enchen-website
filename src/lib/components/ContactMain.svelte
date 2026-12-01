<script lang="ts">
	import FaqList from "$lib/components/FaqList.svelte"
	import { PROJECT_TYPES, STUDIO_ADDRESS, STUDIO_EMAIL, STUDIO_PHONE, STUDIO_PHONE_HREF } from "$lib/contact"

	let submitError = $state("")
	let isSubmitting = $state(false)
	let sentTo = $state("")
	let statusEl: HTMLElement | undefined = $state()

	let firstName = $state("")
	let lastName = $state("")
	let email = $state("")
	let organisation = $state("")
	let phone = $state("")
	let projectType = $state("")
	let budget = $state("")
	let startDate = $state("")
	let message = $state("")

	async function handleSubmit(e: SubmitEvent) {
		e.preventDefault()
		if (isSubmitting) return

		isSubmitting = true
		submitError = ""

		try {
			const res = await fetch("/api/contact", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ firstName, lastName, email, organisation, phone, projectType, budget, startDate, message, source: "contact-page" }),
			})

			if (!res.ok) {
				const data = await res.json().catch(() => ({}))
				submitError = data.error ?? "Something went wrong. Please try again."
			} else {
				sentTo = email
				firstName = lastName = email = organisation = phone = projectType = budget = startDate = message = ""
				queueMicrotask(() => statusEl?.focus())
			}
		} catch {
			submitError = "Network error. Check your connection and try again; nothing was sent."
		} finally {
			isSubmitting = false
		}
	}

	const faqs = [
		{
			q: "What happens after I submit the form?",
			a: "Within one business day, a member of the Enchen team will review your enquiry and respond personally. If your project is a good fit, we will propose a time for an initial consultation, either in person or by video call, at no charge.",
		},
		{
			q: "How quickly do you respond to enquiries?",
			a: "We aim to respond to every enquiry within one business day. For urgent project requirements, please call us directly or note your timeline in the enquiry form.",
		},
		{
			q: "Do you take on small projects?",
			a: "Yes. We work on projects of all sizes, from single-room redesigns to full commercial fit-outs. The same design process and commitment to quality applies to every engagement, regardless of scale or budget.",
		},
	]
</script>

<!-- Contact Main -->
<div class="contact-page-grid">
	<!-- Info Panel -->
	<div class="contact-info-panel">
		<div class="cip-label">Our Details</div>
		<div class="cip-title">We Would Love to Hear From You</div>
		<p class="cip-body">
			Whether you have a fully formed brief or just an idea, we are happy to talk. Reach us by
			phone, email, or the form; we respond to every enquiry personally.
		</p>
		<div class="cip-details">
			<div class="cip-item">
				<div>
					<div class="cip-key">Address</div>
					<div class="cip-val">{STUDIO_ADDRESS}</div>
				</div>
			</div>
			<div class="cip-item">
				<div>
					<div class="cip-key">Email</div>
					<div class="cip-val">
						<a href="mailto:{STUDIO_EMAIL}">{STUDIO_EMAIL}</a>
					</div>
				</div>
			</div>
			<div class="cip-item">
				<div>
					<div class="cip-key">Phone</div>
					<div class="cip-val"><a href={STUDIO_PHONE_HREF}>{STUDIO_PHONE}</a></div>
				</div>
			</div>
			<div class="cip-item">
				<div>
					<div class="cip-key">Office Hours</div>
					<div class="cip-val">
						Monday - Friday: 8:00am - 6:00pm<br />Saturday: 9:00am - 2:00pm
					</div>
				</div>
			</div>
		</div>
	</div>

	<!-- Form Panel -->
	<div class="contact-form-panel">
		<div class="cip-label-gold">Project Enquiry</div>
		<div class="cfp-title">Tell Us About Your Project</div>
		<p class="cfp-sub">
			We will review your enquiry and respond with a tailored proposal and consultation
			invitation within one business day.
		</p>
		{#if sentTo}
			<div class="form-sent" role="status" tabindex="-1" bind:this={statusEl}>
				<div class="cfp-title">Thank you, your enquiry is with us.</div>
				<p class="cfp-sub">
					A member of the Enchen team will reply to <strong>{sentTo}</strong> within one business day.
					If it’s urgent, call us on <a href={STUDIO_PHONE_HREF}>{STUDIO_PHONE}</a>.
				</p>
				<button type="button" class="form-sent-again" onclick={() => (sentTo = "")}>Send another enquiry</button>
			</div>
		{:else}
		<form id="contactForm" onsubmit={handleSubmit}>
			<div class="form-row">
				<div class="form-group">
					<label class="form-label" for="c-fname">First Name *</label><input
						id="c-fname"
						type="text"
						class="form-input"
						placeholder="Your first name"
						bind:value={firstName}
						required />
				</div>
				<div class="form-group">
					<label class="form-label" for="c-lname">Last Name *</label><input
						id="c-lname"
						type="text"
						class="form-input"
						placeholder="Your last name"
						bind:value={lastName}
						required />
				</div>
			</div>
			<div class="form-row">
				<div class="form-group">
					<label class="form-label" for="c-email">Email Address *</label><input
						id="c-email"
						type="email"
						class="form-input"
						placeholder="you@example.com"
						bind:value={email}
						required />
				</div>
				<div class="form-group">
					<label class="form-label" for="c-phone">Phone Number</label><input
						id="c-phone"
						type="tel"
						class="form-input"
						placeholder="+256 700 000 000"
						bind:value={phone} />
				</div>
			</div>
			<div class="form-row">
				<div class="form-group">
					<label class="form-label" for="c-org">Organisation</label><input
						id="c-org"
						type="text"
						class="form-input"
						autocomplete="organization"
						placeholder="Company, bank, agency…"
						bind:value={organisation} />
				</div>
				<div class="form-group">
					<label class="form-label" for="c-project">Project Type *</label>
					<select id="c-project" class="form-input form-select" bind:value={projectType} required>
						<option value="" disabled>Select a project type</option>
						{#each PROJECT_TYPES as type (type)}
							<option>{type}</option>
						{/each}
					</select>
				</div>
			</div>
			<div class="form-row">
				<div class="form-group">
					<label class="form-label" for="c-budget">Approximate Budget</label>
					<select id="c-budget" class="form-input form-select" bind:value={budget}>
						<option value="" disabled selected>Select a range</option>
						<option>Under UGX 10,000,000</option>
						<option>UGX 10,000,000 – 50,000,000</option>
						<option>UGX 50,000,000 – 150,000,000</option>
						<option>UGX 150,000,000 – 500,000,000</option>
						<option>Above UGX 500,000,000</option>
					</select>
				</div>
				<div class="form-group">
					<label class="form-label" for="c-start">Preferred Start</label>
					<select id="c-start" class="form-input form-select" bind:value={startDate}>
						<option value="" disabled selected>When are you hoping to start?</option>
						<option>As soon as possible</option>
						<option>Within 1–3 months</option>
						<option>Within 3–6 months</option>
						<option>Planning for 6+ months away</option>
					</select>
				</div>
			</div>
			<div class="form-group">
				<label class="form-label" for="c-message">Tell Us About Your Project *</label>
				<textarea
					id="c-message"
					class="form-input form-textarea"
					placeholder="Describe your project, the location, any key requirements, and anything else you think would help us understand what you need."
					rows="5"
					bind:value={message}
					required></textarea>
			</div>
			{#if submitError}
				<p class="form-error" role="alert">{submitError}</p>
			{/if}
			<button type="submit" class="btn primary btn-full" disabled={isSubmitting} aria-busy={isSubmitting}>
				{isSubmitting ? "Sending…" : "Send Enquiry"}
			</button>
		</form>
		{/if}
	</div>
</div>

<!-- FAQ -->
<div class="contact-faq-section">
	<div class="s-label centered">Before You Reach Out</div>
	<h2 class="s-title" style="text-align:center;">
		Quick <span class="h-accent">Answers</span>
	</h2>
	<div class="contact-faq-inner">
		<FaqList items={faqs} />
	</div>
</div>

<style>
	.contact-page-grid {
		display: grid;
		grid-template-columns: 1fr 1.4fr;
		background: var(--off-white);
        position: relative;
	}
	.contact-info-panel {
		background: var(--black);
		padding: 80px 56px;
        position: sticky;
        top: 0;
        display: grid;
        align-content: center;
        max-height: 100vh;
	}
	.cip-label {
		font-size: 10px;
		letter-spacing: 3px;
		text-transform: uppercase;
		color: var(--accent);
		margin-bottom: 20px;
	}
	.cip-title {
		font-family: var(--font-heading);
		font-size: clamp(22px, 2.2vw, 30px);
		font-weight: 700;
		letter-spacing: -0.04em;
		color: white;
		margin-bottom: 16px;
		line-height: 1.2;
	}
	.cip-body {
		font-size: 14px;
		line-height: 1.8;
		color: rgba(255, 255, 255, 0.45);
		margin-bottom: 40px;
	}
	.cip-details {
		display: flex;
		flex-direction: column;
		gap: 24px;
		margin-bottom: 40px;
	}
	.cip-item {
		display: flex;
		gap: 16px;
		align-items: flex-start;
	}
	.cip-key {
		font-size: 9px;
		letter-spacing: 2px;
		text-transform: uppercase;
		color: var(--accent);
		margin-bottom: 4px;
		opacity: 0.7;
	}
	.cip-val {
		font-size: 13px;
		color: rgba(255, 255, 255, 0.65);
		line-height: 1.6;
	}
	.cip-val :global(a) {
		color: rgba(255, 255, 255, 0.65);
		text-decoration: none;
		transition: color 0.2s;
	}
	.cip-val :global(a:hover) {
		color: var(--accent);
	}
	
	.contact-form-panel {
		background: white;
		padding: 80px 56px;
	}
	.cip-label-gold {
		font-size: 10px;
		letter-spacing: 3px;
		text-transform: uppercase;
		color: var(--accent);
		margin-bottom: 16px;
	}
	.cfp-title {
		font-family: var(--font-heading);
		font-size: clamp(24px, 2.5vw, 32px);
		font-weight: 700;
		letter-spacing: -0.04em;
		color: var(--black);
		margin-bottom: 8px;
		line-height: 1.2;
	}
	.cfp-sub {
		font-size: 14px;
		color: var(--text-mid);
		margin-bottom: 36px;
		line-height: 1.7;
	}
	.form-row {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 16px;
	}
	.form-group {
		display: flex;
		flex-direction: column;
		gap: 6px;
		margin-bottom: 16px;
	}
	.form-label {
		font-size: var(--text-base);
		text-transform: uppercase;
		color: var(--text-mid);
	}
	.form-input {
		height: 46px;
		border: 1px solid var(--border);
		background: var(--off-white);
		padding: 0 16px;
		font-size: var(--text-body);
		color: var(--black);
		transition: border-color 0.2s;
		font-family: inherit;
		appearance: none;
		-webkit-appearance: none;

        border-radius: var(--space-2);
	}
	.form-input:focus-visible {
		border-color: var(--accent);
		outline: 2px solid var(--accent-20);
		outline-offset: 0;
	}
	.form-textarea {
		height: auto;
		padding: 14px 16px;
		resize: vertical;
	}
	.form-select {
		cursor: pointer;
	}
	.btn-full {
		width: 100%;
		display: block;
		text-align: center;
	}
	.btn-full:disabled {
		opacity: 0.6;
		cursor: not-allowed;
	}
	.form-error {
		font-size: var(--text-md);
		color: var(--error);
		margin-bottom: var(--space-3);
	}
	.form-sent:focus {
		outline: none;
	}
	.form-sent a {
		color: var(--accent);
	}
	.form-sent-again {
		background: none;
		border: none;
		padding: 0;
		font: inherit;
		font-size: var(--text-md);
		color: var(--text-mid);
		text-decoration: underline;
		text-underline-offset: 3px;
		cursor: pointer;
	}
	.form-sent-again:hover {
		color: var(--accent);
	}
	.contact-faq-section {
		background: var(--off-white);
		padding: 100px 64px 120px;
	}
	.contact-faq-inner {
		margin-top: 48px;
		max-width: 800px;
		margin-left: auto;
		margin-right: auto;
	}
	@media (max-width: 1024px) {
		.contact-page-grid {
			grid-template-columns: 1fr;
		}
        .contact-info-panel {
            position: relative;
        }
		.contact-info-panel,
		.contact-form-panel {
			padding: 60px 32px;
		}
		.contact-faq-section {
			padding: 64px 32px 80px;
		}
	}
	@media (max-width: 640px) {
		.contact-info-panel,
		.contact-form-panel {
			padding: 48px 20px;
		}
		.form-row {
			grid-template-columns: 1fr;
		}
		.contact-faq-section {
			padding: 56px 20px 64px;
		}
	}
</style>
