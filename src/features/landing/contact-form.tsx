import { useState, type FormEvent } from 'react';
import { copy } from '#/features/landing/copy';
import { useLocale } from '#/features/landing/locale';

const formEndpoint = 'https://formsubmit.co/ajax/outrosmundos1@gmail.com';

export function ContactForm() {
	const { locale } = useLocale();
	const [sending, setSending] = useState(false);
	const [result, setResult] = useState<'success' | 'error' | null>(null);

	async function handleSubmit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		const form = event.currentTarget;
		setSending(true);
		setResult(null);

		try {
			const response = await fetch(formEndpoint, {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json',
					Accept: 'application/json',
				},
				body: JSON.stringify(Object.fromEntries(new FormData(form).entries())),
			});
			const payload: { success?: boolean | string } = await response.json();
			if (!response.ok || payload.success === false || payload.success === 'false') {
				throw new Error('Contact form request failed');
			}
			setResult('success');
			form.reset();
		} catch {
			setResult('error');
		} finally {
			setSending(false);
		}
	}

	return (
		<form className="mt-7 grid gap-5" onSubmit={handleSubmit}>
			<input type="hidden" name="_subject" value="Mensagem pelo site Outros Mundos" />
			<div className="absolute -left-[10000px] h-px w-px overflow-hidden" aria-hidden="true">
				<label htmlFor="contact-website">Não preencha este campo</label>
				<input id="contact-website" type="text" name="_honey" tabIndex={-1} autoComplete="off" />
			</div>
			<div className="grid gap-5 sm:grid-cols-2">
				<label className="form-control w-full">
					<span className="label-text mb-2 text-sm text-base-content/75">{copy.guests.nameLabel[locale]}</span>
					<input className="input input-bordered w-full border-base-content/20 bg-base-100" name="name" autoComplete="name" required maxLength={100} />
				</label>
				<label className="form-control w-full">
					<span className="label-text mb-2 text-sm text-base-content/75">{copy.guests.emailLabel[locale]}</span>
					<input className="input input-bordered w-full border-base-content/20 bg-base-100" name="email" type="email" autoComplete="email" required maxLength={254} />
				</label>
			</div>
			<label className="form-control w-full">
				<span className="label-text mb-2 text-sm text-base-content/75">{copy.guests.subjectLabel[locale]}</span>
				<input className="input input-bordered w-full border-base-content/20 bg-base-100" name="subject" required maxLength={150} />
			</label>
			<label className="form-control w-full">
				<span className="label-text mb-2 text-sm text-base-content/75">{copy.guests.messageLabel[locale]}</span>
				<textarea className="textarea textarea-bordered min-h-36 w-full border-base-content/20 bg-base-100" name="message" required maxLength={5000} />
			</label>
			<div className="flex flex-wrap items-center gap-5">
				<button type="submit" className="btn btn-primary px-7" disabled={sending}>
					{sending ? copy.guests.sendingLabel[locale] : copy.guests.sendLabel[locale]}
				</button>
				<p className="text-xs leading-relaxed text-base-content/50">{copy.guests.privacyNote[locale]}</p>
			</div>
			<p className="min-h-6 text-sm" aria-live="polite" role="status">
				{result === 'success' ? <span className="text-success">{copy.guests.successMessage[locale]}</span> : null}
				{result === 'error' ? <span className="text-error">{copy.guests.errorMessage[locale]}</span> : null}
			</p>
		</form>
	);
}
