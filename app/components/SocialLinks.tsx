import { FaGithub, FaInstagram, FaLinkedin } from 'react-icons/fa';

const SOCIALS = [
	{ label: 'GitHub', href: 'https://github.com/Ayaon-Norhani', Icon: FaGithub },
	{ label: 'LinkedIn', href: 'https://www.linkedin.com/in/norhani-ayaon/', Icon: FaLinkedin },
	{ label: 'Instagram', href: 'https://www.instagram.com/cindy.yn_/', Icon: FaInstagram },
];

export default function SocialLinks() {
	return (
		<>
			{SOCIALS.map(({ label, href, Icon }) => (
				<a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} title={label} className="rounded-full p-2 text-slate-700 transition hover:bg-slate-100 hover:text-rose-600">
					<Icon aria-hidden="true" size={26} />
				</a>
			))}
		</>
	);
}