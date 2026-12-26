import Image from 'next/image';
import type { ReactNode } from 'react';
import { FaBook, FaGithub, FaShoppingCart } from 'react-icons/fa';
import ReviewForm from './ReviewForm';
import SocialLinks from './SocialLinks';
import Experience from './Experience';

const SKILLS = {
	'Development': ['Go', 'Python', 'JavaScript', 'TypeScript', 'React', 'Django REST Framework', 'HTML', 'CSS'],
	'AI and integrations': ['Claude', 'ChatGPT', 'Google Gemini', 'Meta Marketing API', 'Shopify'],
	'Data': ['PostgreSQL', 'MySQL', 'MongoDB', 'Elasticsearch', 'Data entry and database management'],
	'Testing and tools': ['Postman', 'Docker', 'Adobe Photoshop', 'Office software'],
	'IT support': ['Linux', 'macOS', 'Network troubleshooting', 'System management'],
	'Admin': ['Project management', 'Virtual assistance', 'Task management tools', 'Documentation and reporting'],
};

const PROJECTS = [
	{
		name: 'RouteGuard ELD',
		repo: 'https://github.com/Ayaon-Norhani/routeguard-hos-planner',
		image: '/projects/routeguard.png',
		text: 'A trucking route planner that builds a compliant driving schedule, an interactive route map and printable daily log sheets.',
		tags: ['Django REST Framework', 'Python', 'React', 'TypeScript'],
		color: 'bg-sky-100',
		href: 'https://routeguard-hos-planner.vercel.app/',
	},
	{
		name: 'AdPulse DTC',
		repo: 'https://github.com/Ayaon-Norhani/adpulse-dtc',
		image: '/projects/adpulse.png',
		text: 'An internal growth tool for e-commerce teams that automates ad triage, generates ads and landing pages with AI, and publishes pages to Shopify.',
		tags: ['Google Gemini', 'Meta Marketing API', 'Shopify GraphQL'],
		color: 'bg-amber-100',
		href: 'https://adpulse-dtc.vercel.app/',
	},
	{
		name: 'Konek-To-Book',
		repo: 'https://github.com/MSU-Students/Konek-To-Book',
		Icon: FaBook,
		text: 'A system designed to automate the library operations of MSU-ISED, enhance book search efficiency, and improve the management of records and borrowings.',
		tags: ['JavaScript', 'MySQL', 'Web', 'Android'],
		color: 'bg-rose-100',
	},
	{
		name: 'S&S Grocery Store Automated POS & Inventory System',
		Icon: FaShoppingCart,
		text: 'An integrated system that automates sales, inventory tracking, and reporting for S&S Grocery Store.',
		tags: ['Java', 'MySQL', 'Web'],
		color: 'bg-teal-100',
	},
];

const PROCESS = [
	['Ideation and planning', 'Requirements gathering and process documentation', 'Workflow optimization and task coordination', 'Tool implementation and functionality testing'],
	['Development', 'Supporting technical planning and documentation', 'Agile development with sprint planning', 'Continuous testing and tracking team progress'],
	['Launch and growth', 'Coordinating deployment and release schedules', 'Implementing monitoring tools and performance logs', 'Regular updates and feature enhancements'],
];

const REVIEWS = [
	['Brian Vergara', 'Frontend Developer', 'brian.png', 'Collaborating with Norhani is always a great experience. She understands system design well and quickly supports the front-end team with reliable APIs and smart solutions. Her attention to detail, clear communication, and fast troubleshooting keep our workflow smooth and productive. She is an important part of our team, and I truly value working with her.'],
	['Naeem Mangcol Jr.', 'Backend Developer', 'naeem.png', 'Working with Norhani has been an absolute game-changer for our development team. Her ability to quickly understand complex requirements and translate them into efficient, scalable code is impressive. She consistently delivered clean, high-quality work on time, and often went above and beyond by suggesting improvements that saved us time and resources. Her professionalism and problem-solving mindset make them a true asset to any tech project.'],
	['Basam Serad', 'Backend Developer', 'basam.png', 'Norhani is a wonderful colleague to have on the team. She is a talented software developer who collaborates well with everyone. Always approachable and eager to help, she consistently steps up whenever support is needed. Her positive attitude makes working alongside her genuinely enjoyable. Whether she is solving complex problems or handling everyday administrative tasks, you can always count on her dedication and reliability.'],
	['John Leyban Lazada', 'Data Engineer', 'leyban.png', 'Norhani is great to work with. She consistently brings fresh, creative ideas to the team. Whether she is simplifying workflows or helping the team work better together, she is always looking for ways to improve the workplace for everyone. Her proactive attitude and innovative approach make a real difference.'],
];

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
	return (
		<section id={id} className="scroll-mt-24 px-4 py-20">
			<div className={`mx-auto max-w-6xl ${id === 'contact' ? 'text-center' : ''}`}>
				<h2 className="mb-10 text-3xl font-bold tracking-tight sm:text-5xl">{title}</h2>
				{children}
			</div>
		</section>
	);
}

export default function Sections() {
	return (
		<div className="bg-white font-[family-name:var(--font-geist-sans)] text-slate-900">
			<Section id="technical expertise" title="Skills">
				<dl className="divide-y divide-slate-200">
					{Object.entries(SKILLS).map(([group, items]) => (
						<div key={group} className="grid gap-3 py-5 sm:grid-cols-[220px_1fr]">
							<dt className="text-lg font-semibold">{group}</dt>
							<dd className="flex flex-wrap gap-2">
								{items.map((item) => (
									<span key={item} className="rounded-full bg-slate-100 px-4 py-1.5 text-sm">{item}</span>
								))}
							</dd>
						</div>
					))}
				</dl>
			</Section>

			<Section id="projects" title="Projects">
				<div className="grid gap-6">
					{PROJECTS.map((p) => (
						<article key={p.name} className={`${p.color} relative grid overflow-hidden rounded-3xl md:grid-cols-2 ${p.href ? 'transition hover:-translate-y-1 hover:shadow-lg focus-within:ring-2 focus-within:ring-slate-900' : ''}`}>
							<div aria-hidden="true" className="relative flex aspect-video items-center justify-center md:aspect-auto md:min-h-72">
								{p.image ? (
									<Image src={p.image} alt="" fill sizes="(min-width: 768px) 576px, 100vw" className="object-cover object-top" />
								) : (
									p.Icon && <p.Icon size={96} className="text-slate-700/70" />
								)}
							</div>
							<div className="bg-white/50 p-8">
							<h3 className="text-2xl font-bold">{p.name}</h3>
							<p className="mt-4 text-slate-700">{p.text}</p>
							<p className="mt-6 text-sm font-medium">{p.tags.join(', ')}</p>
							{(p.href || p.repo) && (
	<div className="mt-4 flex items-center gap-4">
		{p.href && (
			<a href={p.href} target="_blank" rel="noopener noreferrer" className="font-semibold underline outline-none after:absolute after:inset-0">
				View live project<span className="sr-only">: {p.name}</span>
			</a>
		)}
		{p.repo && (
			<a href={p.repo} target="_blank" rel="noopener noreferrer" aria-label={`${p.name} code on GitHub`} title="View code on GitHub" className="relative z-10 text-slate-800 hover:text-rose-600">
				<FaGithub aria-hidden="true" size={20} />
			</a>
		)}
	</div>
)}
							</div>
						</article>
					))}
				</div>
			</Section>

			<Experience />

			<Section id="development process" title="How I work">
				<ol className="grid gap-8 md:grid-cols-3">
					{PROCESS.map(([title, ...steps], i) => (
						<li key={title} className="border-t-4 border-amber-300 pt-5">
							<h3 className="text-xl font-semibold">{i + 1}. {title}</h3>
							<ul className="mt-4 space-y-3 text-slate-600">
								{steps.map((s) => <li key={s}>{s}</li>)}
							</ul>
						</li>
					))}
				</ol>
			</Section>

			<Section id="testimonials" title="From people I have worked with">
				<div tabIndex={0} className="flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4">
					{REVIEWS.map(([name, role, avatar, quote]) => (
						<figure key={name} className="flex w-[85%] shrink-0 snap-start flex-col justify-between rounded-3xl bg-slate-50 p-7 sm:w-[420px]">
							<blockquote className="text-slate-700">“{quote}”</blockquote>
							<figcaption className="mt-6 flex items-center gap-3">
								<Image src={`/${avatar}`} alt="" width={48} height={48} className="h-12 w-12 rounded-full object-cover" />
								<span>
									<strong className="block">{name}</strong>
									<span className="text-sm text-slate-600">{role}, INC.</span>
								</span>
							</figcaption>
						</figure>
					))}
				</div>
				<ReviewForm />
			</Section>

			<Section id="contact" title="Let’s work together">
				<p className="text-slate-600">Parañaque City, Metro Manila</p>
				<div className="mt-6 flex flex-wrap items-center justify-center gap-5 font-medium">
					<a href="mailto:norhani.ayaon@gmail.com" className="rounded-full bg-slate-900 px-7 py-3 text-white hover:bg-rose-700">Email me</a>
					<a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="rounded-full border border-slate-300 px-7 py-3 hover:bg-slate-100">View resume</a>
					<SocialLinks />
				</div>
			</Section>
		</div>
	);
}