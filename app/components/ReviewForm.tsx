'use client';

import { FormEvent, useState } from 'react';

const ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;
const FIELD = 'w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5';

export default function ReviewForm() {
	const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

	async function handleSubmit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		const data = new FormData(event.currentTarget);
		data.append('access_key', ACCESS_KEY ?? '');
		data.append('subject', 'New testimonial waiting for your approval');
		setStatus('sending');
		try {
			const response = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: data });
			setStatus(response.ok ? 'sent' : 'error');
		} catch {
			setStatus('error');
		}
	}

	if (status === 'sent') {
		return <p role="status" className="mt-8 rounded-3xl bg-teal-100 p-7">Thank you! Your testimonial was sent and will appear once approved.</p>;
	}

	return (
		<form onSubmit={handleSubmit} className="mx-auto mt-8 max-w-2xl space-y-3 rounded-3xl bg-slate-50 p-7">
			<h3 className="text-xl font-bold">Worked with me? Write a testimonial</h3>
			<input name="name" required maxLength={60} placeholder="Your name" aria-label="Your name" className={FIELD} />
			<input name="role" required maxLength={80} placeholder="Your role and company" aria-label="Your role and company" className={FIELD} />
			<textarea name="message" required maxLength={600} rows={4} placeholder="Your testimonial" aria-label="Your testimonial" className={FIELD} />
			{/* Honeypot: people never see it, bots tick it */}
			<input type="checkbox" name="botcheck" tabIndex={-1} className="hidden" />
			<p className="text-sm text-slate-600">If approved, your name, role and message will be shown publicly here.</p>
			<button disabled={status === 'sending'} className="rounded-full bg-slate-900 px-7 py-3 font-medium text-white hover:bg-rose-700 disabled:opacity-60">
				{status === 'sending' ? 'Sending…' : 'Send testimonial'}
			</button>
			{status === 'error' && <p role="alert" className="text-rose-700">It didn’t send. Please try again.</p>}
		</form>
	);
}