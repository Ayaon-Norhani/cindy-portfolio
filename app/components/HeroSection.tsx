'use client';

import DotPortrait from './DotPortrait';

const LINKS = [
	['Skills', '#technical%20expertise'],
	['Projects', '#projects'],
	['Experience', '#experience'],
	['Process', '#development%20process'],
	['Reviews', '#testimonials'],
	['Contact', '#contact'],
];

export default function HeroSection() {
	const role = 'text-4xl lg:text-6xl font-bold tracking-tight';
	const blurb = 'mt-3 max-w-xs text-slate-600';

	return (
		<>
			<header className="sticky top-0 z-50 bg-white/60 text-slate-900 backdrop-blur-lg">
				<nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-4">
					<a href="#home" className="text-lg font-bold">norhani.ayaon</a>
					<ul className="flex flex-wrap gap-4 text-sm font-medium sm:gap-7">
						{LINKS.map(([label, href]) => (
							<li key={href}>
								<a href={href} className="hover:text-rose-600">{label}</a>
							</li>
						))}
					</ul>
				</nav>
			</header>

			<section id="home" className="bg-white font-[family-name:var(--font-geist-sans)] text-slate-900">                     
			<h1 className="px-4 pt-8 text-center text-xl sm:text-2xl tracking-tight text-slate-900">Hi, I&#39;m <span className="font-extrabold text-[#8b2e36]">Norhani Ayaon</span>.<span aria-hidden="true" className="cursor" /></h1>

				<div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-6 px-4 pt-6 text-center md:grid-cols-[1fr_380px_1fr]">
					<div className="md:text-left">
						<h2 className={role}>Software Developer</h2>
						<p className={`${blurb} mx-auto md:mx-0`}>
							I build backend systems and APIs with Go and Python.
						</p>
					</div>

					<div className="order-first mx-auto aspect-[4/5] w-full max-w-[380px] self-end md:order-none">
					<DotPortrait />
					</div>

					<div className="pb-8 md:pb-0 md:text-left">
						<h2 className={role}>QA &amp; IT Support</h2>
						<p className={`${blurb} mx-auto md:mx-0`}>
							I test, troubleshoot and keep teams and their tools running.
						</p>
					</div>
				</div>
			</section>
		</>
	);
}