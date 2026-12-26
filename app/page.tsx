import HeroSection from './components/HeroSection';
import Sections from './components/Sections';

export default function Portfolio() {
	return (
		<main className="min-h-screen overflow-x-clip bg-white">
			<HeroSection />
			<Sections />
		</main>
	);
}