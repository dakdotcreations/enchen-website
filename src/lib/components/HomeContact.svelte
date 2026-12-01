<script lang="ts">
	import { MapPin, Mail, Phone, Clock, Check } from '@lucide/svelte';
	import { PROJECT_TYPES, STUDIO_ADDRESS, STUDIO_EMAIL, STUDIO_PHONE, STUDIO_PHONE_HREF } from '$lib/contact';

	let submitError = $state("")
	let isSubmitting = $state(false)
	let sentTo = $state("")

	let firstName = $state("")
	let lastName = $state("")
	let email = $state("")
	let organisation = $state("")
	let phone = $state("")
	let projectType = $state("")
	let message = $state("")

	let statusEl: HTMLElement | undefined = $state()

	async function handleSubmit(e: SubmitEvent) {
		e.preventDefault()
		if (isSubmitting) return

		isSubmitting = true
		submitError = ""

		try {
			const res = await fetch("/api/contact", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ firstName, lastName, email, organisation, phone, projectType, message, source: "homepage" }),
			})

			if (!res.ok) {
				const data = await res.json().catch(() => ({}))
				submitError = data.error ?? "Something went wrong. Please try again."
			} else {
				sentTo = email
				firstName = lastName = email = organisation = phone = projectType = message = ""
				queueMicrotask(() => statusEl?.focus())
			}
		} catch {
			submitError = "Network error. Check your connection and try again; nothing was sent."
		} finally {
			isSubmitting = false
		}
	}
</script>

<section id="contact">
	<div class="s-label">Get In Touch</div>
	<h2 class="s-title">Start Your <span class="h-accent">Project</span></h2>
	<div class="contact-grid">
		<div>
			<div class="c-detail">
				<div class="c-icon"><MapPin size={16} /></div>
				<div>
					<div class="c-title">Our Studio</div>
					<div class="c-val">Enchen Creative Hub<br />{STUDIO_ADDRESS}</div>
				</div>
			</div>
			<div class="c-detail">
				<div class="c-icon"><Mail size={16} /></div>
				<div>
					<div class="c-title">Email Us</div>
					<div class="c-val"><a href="mailto:{STUDIO_EMAIL}">{STUDIO_EMAIL}</a></div>
				</div>
			</div>
			<div class="c-detail">
				<div class="c-icon"><Phone size={16} /></div>
				<div>
					<div class="c-title">Call Us</div>
					<div class="c-val"><a href={STUDIO_PHONE_HREF}>{STUDIO_PHONE}</a></div>
				</div>
			</div>
			<div class="c-detail">
				<div class="c-icon"><Clock size={16} /></div>
				<div>
					<div class="c-title">Studio Hours</div>
					<div class="c-val">
						Mon – Fri: 8:00 am – 6:00 pm<br />Saturday: 9:00 am – 2:00 pm
					</div>
				</div>
			</div>
		</div>
		<div>
			{#if sentTo}
				<div class="f-sent" role="status" tabindex="-1" bind:this={statusEl}>
					<div class="f-sent-icon"><Check size={20} /></div>
					<h3 class="f-sent-title">Thank you, your enquiry is with us.</h3>
					<p class="f-sent-body">
						A member of the Enchen team will reply to <strong>{sentTo}</strong> within one business day.
						If it’s urgent, call us on <a href={STUDIO_PHONE_HREF}>{STUDIO_PHONE}</a>.
					</p>
					<button type="button" class="f-sent-again" onclick={() => (sentTo = "")}>Send another enquiry</button>
				</div>
			{:else}
				<form onsubmit={handleSubmit} aria-describedby="h-form-note">
					<p class="f-note" id="h-form-note">
						Fields marked <span aria-hidden="true">*</span><span class="sr-only">with an asterisk</span> are required. We reply within one business day.
					</p>
					<div class="form-row">
						<div class="f-field">
							<label for="h-fname">First name <span class="req" aria-hidden="true">*</span></label>
							<input id="h-fname" type="text" autocomplete="given-name" required bind:value={firstName} />
						</div>
						<div class="f-field">
							<label for="h-lname">Last name <span class="req" aria-hidden="true">*</span></label>
							<input id="h-lname" type="text" autocomplete="family-name" required bind:value={lastName} />
						</div>
					</div>
					<div class="form-row">
						<div class="f-field">
							<label for="h-email">Email address <span class="req" aria-hidden="true">*</span></label>
							<input id="h-email" type="email" autocomplete="email" required bind:value={email} />
						</div>
						<div class="f-field">
							<label for="h-phone">Phone</label>
							<input id="h-phone" type="tel" autocomplete="tel" placeholder="+256 700 000 000" bind:value={phone} />
						</div>
					</div>
					<div class="form-row">
						<div class="f-field">
							<label for="h-org">Organisation</label>
							<input id="h-org" type="text" autocomplete="organization" placeholder="Company, bank, agency…" bind:value={organisation} />
						</div>
						<div class="f-field">
							<label for="h-project">Project type</label>
							<select id="h-project" bind:value={projectType}>
								<option value="" disabled>Select a service</option>
								{#each PROJECT_TYPES as type (type)}
									<option>{type}</option>
								{/each}
							</select>
						</div>
					</div>
					<div class="f-field">
						<label for="h-message">About your project <span class="req" aria-hidden="true">*</span></label>
						<textarea
							id="h-message"
							rows="4"
							required
							placeholder="The space, its size, and when you need it ready…"
							bind:value={message}></textarea>
					</div>
					{#if submitError}
						<p class="f-error" role="alert">{submitError}</p>
					{/if}
					<button class="f-submit" type="submit" disabled={isSubmitting} aria-busy={isSubmitting}>
						{isSubmitting ? "Sending…" : "Send enquiry"}
					</button>
				</form>
			{/if}
		</div>
	</div>
</section>

<style>
	#contact {
		background: var(--off-white);
		padding: var(--space-30) var(--space-16);
	}
	.contact-grid {
		display: grid;
		grid-template-columns: 1fr 1.2fr;
		gap: var(--space-22);
		margin-top: var(--space-20);
	}
	.c-detail {
		display: flex;
		gap: var(--space-5);
		margin-bottom: var(--space-9);
		padding-bottom: var(--space-9);
		border-bottom: 1px solid var(--border);
	}
	.c-detail:last-child {
		border-bottom: none;
		margin-bottom: 0;
	}
	.c-icon {
		width: var(--space-10);
		height: var(--space-10);
		flex-shrink: 0;
		border: 1px solid var(--border);
		background: var(--white);
		display: flex;
		align-items: center;
		justify-content: center;
		border-radius: var(--space-8);
	}
	.c-title {
		font-size: var(--text-base);
		text-transform: uppercase;
		letter-spacing: var(--tracking-wide);
		color: var(--accent);
		margin-bottom: var(--space-1);
	}
	.c-val {
		font-size: var(--text-md);
		line-height: 1.75;
		color: var(--text-mid);
	}
	.c-val a {
		color: inherit;
		text-decoration: underline;
		text-decoration-color: var(--border);
		text-underline-offset: 3px;
		transition: color 0.2s, text-decoration-color 0.2s;
	}
	.c-val a:hover {
		color: var(--accent);
		text-decoration-color: currentColor;
	}
	.f-note {
		font-size: var(--text-md);
		color: var(--text-mid);
		margin-bottom: var(--space-6);
	}
	.form-row {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: var(--space-3);
	}
	.f-field {
		margin-bottom: var(--space-4);
	}
	.f-field label {
		display: block;
		font-size: var(--text-base);
		letter-spacing: var(--tracking-wide);
		text-transform: uppercase;
		color: var(--text-mid);
		margin-bottom: var(--space-2);
	}
	.req {
		color: var(--accent);
	}
	.f-field input,
	.f-field textarea,
	.f-field select {
		width: 100%;
		border: 1px solid var(--border);
		background: var(--white);
		color: var(--text);
		padding: 13px var(--space-4);
		font-family: var(--font-body);
		font-size: var(--text-body);
		transition: border-color 0.3s;
		appearance: none;
		border-radius: var(--space-2);
	}
	.f-field select {
		background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%234a4a4a' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E");
		background-repeat: no-repeat;
		background-position: right var(--space-4) center;
		padding-right: var(--space-10);
	}
	.f-field input::placeholder,
	.f-field textarea::placeholder {
		color: #767676;
	}
	.f-field input:focus-visible,
	.f-field textarea:focus-visible,
	.f-field select:focus-visible {
		border-color: var(--accent);
		outline: 2px solid var(--accent-20);
		outline-offset: 0;
	}
	.f-field textarea {
		resize: vertical;
		min-height: 110px;
	}
	.f-submit {
		width: 100%;
		border: none;
		background: var(--dark);
		color: var(--white);
		font-family: var(--font-body);
		font-size: var(--text-base);
		font-weight: 500;
		letter-spacing: var(--tracking-sm);
		text-transform: uppercase;
		padding: var(--space-4);
		cursor: pointer;
		transition: background 0.3s;
		margin-top: var(--space-1);
		border-radius: var(--space-2);
	}
	.f-submit:hover:not(:disabled) {
		background: var(--accent);
	}
	.f-submit:disabled {
		opacity: 0.6;
		cursor: progress;
	}
	.f-error {
		font-size: var(--text-md);
		color: var(--error);
		margin-bottom: var(--space-3);
	}
	.f-sent {
		border: 1px solid var(--border);
		background: var(--white);
		border-radius: var(--space-2);
		padding: var(--space-10);
	}
	.f-sent:focus {
		outline: none;
	}
	.f-sent-icon {
		width: var(--space-11);
		height: var(--space-11);
		border-radius: var(--radius-full);
		background: var(--accent-dim);
		color: var(--accent);
		display: flex;
		align-items: center;
		justify-content: center;
		margin-bottom: var(--space-6);
	}
	.f-sent-title {
		font-family: var(--font-heading);
		font-size: var(--text-2xl);
		line-height: 1.2;
		letter-spacing: var(--tracking-snug);
		color: var(--text);
		margin-bottom: var(--space-3);
	}
	.f-sent-body {
		font-size: var(--text-body);
		line-height: 1.7;
		color: var(--text-mid);
		max-width: 46ch;
		margin-bottom: var(--space-6);
	}
	.f-sent-body a {
		color: var(--accent);
	}
	.f-sent-again {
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
	.f-sent-again:hover {
		color: var(--accent);
	}
	@media (max-width: 1024px) {
		#contact {
			padding: var(--space-20) var(--space-8);
		}
		.contact-grid {
			grid-template-columns: 1fr;
			gap: var(--space-11);
		}
	}
	@media (max-width: 640px) {
		#contact {
			padding: var(--space-16) var(--space-4);
		}
		.form-row {
			grid-template-columns: 1fr;
			gap: 0;
		}
		.f-sent {
			padding: var(--space-6);
		}
	}
</style>
