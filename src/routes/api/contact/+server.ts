import { json } from '@sveltejs/kit';
import { sendContactEmail, type ContactFormData } from '$lib/server/mailer';
import type { RequestHandler } from './$types';

export const POST: RequestHandler = async ({ request }) => {
	let body: Record<string, string>;

	try {
		body = await request.json();
	} catch {
		return json({ error: 'Invalid request body.' }, { status: 400 });
	}

	const str = (v: unknown) => (typeof v === 'string' ? v.trim() : '');
	const firstName = str(body.firstName);
	const lastName = str(body.lastName);
	const email = str(body.email);
	const message = str(body.message);
	const { organisation, phone, projectType, budget, startDate, source } = body;

	const required: [string, string][] = [
		['first name', firstName],
		['last name', lastName],
		['email address', email],
		['message', message],
	];
	const missing = required.filter(([, v]) => !v).map(([label]) => label);
	if (missing.length) {
		return json(
			{ error: `Please add your ${missing.join(', ')}.`, fields: missing },
			{ status: 400 }
		);
	}

	const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
	if (!emailRegex.test(email)) {
		return json(
			{ error: 'That email address doesn’t look right. Check it and try again.', fields: ['email address'] },
			{ status: 400 }
		);
	}

	const validSources = ['contact-page', 'homepage'] as const;
	const safeSource: ContactFormData['source'] = validSources.includes(source as ContactFormData['source'])
		? (source as ContactFormData['source'])
		: 'contact-page';

	const data: ContactFormData = {
		firstName: firstName.slice(0, 100),
		lastName: lastName.slice(0, 100),
		email: email.slice(0, 254),
		organisation: str(organisation).slice(0, 150) || undefined,
		phone: str(phone).slice(0, 50) || undefined,
		projectType: str(projectType).slice(0, 100) || undefined,
		budget: str(budget).slice(0, 100) || undefined,
		startDate: str(startDate).slice(0, 100) || undefined,
		message: message.slice(0, 5000),
		source: safeSource,
	};

	try {
		await sendContactEmail(data);
		return json({ success: true });
	} catch (err) {
		console.error('[contact] Failed to send email:', err);
		return json(
			{ error: 'Your enquiry couldn’t be sent just now. Please try again, or email info@enchencreative.com directly.' },
			{ status: 500 }
		);
	}
};
