const JOBS = [
	{
		title: 'Software Engineer / QA Engineer',
		company: 'Newstars Inc. (Hybrid)',
		dates: 'March 2023 – October 2026',
		points: [
			'Designed, built and maintained Go microservices and REST APIs.',
			'Wrote table-driven unit tests with a 90%+ coverage threshold before merge, and reviewed pull requests on GitHub.',
			'Designed PostgreSQL schemas and queries, and traced defects across services to their root cause.',
			'Used AI coding assistants, with human code review and database checks to protect quality.',
			'Worked daily in English with product owners and engineers in the Philippines, Vietnam and Thailand.',
		],
	},
	{
		title: 'Remote IT Support Specialist',
		company: 'Ascenders Business Services, Pasig City',
		dates: 'September 2022 – December 2022',
		points: [
			'Handled support cases across 50+ distributed user environments, from diagnosis to closure.',
		],
	},
];

const EDUCATION = [
	{
		title: 'BS Information Technology',
		school: 'Mindanao State University, Main Campus',
		dates: '2018 – 2023',
		note: 'Dean’s Lister and DOST-SEI scholarship recipient',
	},
	{
		title: 'Technical-Vocational-Livelihood: ICT strand',
		school: 'Mindanao State University, Main Campus Senior High School',
		dates: '2016 – 2018',
	},
	{
		title: 'Civil Service Professional Eligibility',
		school: 'Civil Service Examination passer',
	},
];

const HEADING = 'mb-10 text-3xl font-bold tracking-tight sm:text-5xl';

export default function Experience() {
	return (
		<section id="experience" className="scroll-mt-24 px-4 py-20">
			<div className="mx-auto max-w-6xl">
				<h2 className={HEADING}>Experience</h2>
				<div className="divide-y divide-slate-200">
					{JOBS.map((job) => (
						<article key={job.company} className="grid gap-3 py-8 md:grid-cols-[260px_1fr]">
							<p className="text-sm font-medium text-slate-600">{job.dates}</p>
							<div>
								<h3 className="text-xl font-semibold">{job.title}</h3>
								<p className="text-slate-600">{job.company}</p>
								<ul className="mt-4 list-disc space-y-2 pl-5 text-slate-700">
									{job.points.map((point) => <li key={point}>{point}</li>)}
								</ul>
							</div>
						</article>
					))}
				</div>

				<h2 className={`${HEADING} mt-20`}>Education</h2>
				<div className="grid gap-6 md:grid-cols-3">
					{EDUCATION.map((item) => (
						<article key={item.title} className="rounded-3xl bg-slate-50 p-7">
							{item.dates && <p className="mb-2 text-sm font-medium text-slate-600">{item.dates}</p>}
							<h3 className="text-lg font-semibold">{item.title}</h3>
							<p className="mt-2 text-slate-600">{item.school}</p>
							{item.note && <p className="mt-3 text-slate-700">{item.note}</p>}
						</article>
					))}
				</div>
			</div>
		</section>
	);
}