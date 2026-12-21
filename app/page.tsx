import { ExploreLinks } from "@/components/ExploreLinks";
import { Game } from "@/components/Game";

export default function Home() {
	return (
		<main className="content-page">
			<header className="page-heading">
				<p className="eyebrow">CoinGuesser</p>
				<h1>Crypto logo quiz</h1>
				<p>
					Can you recognise the cryptocurrency from its logo? Choose the right name from four options and see how many
					you can identify.
				</p>
			</header>
			<Game />
			<section className="content-section">
				<h2>How to play</h2>
				<p>
					Start the quiz, look at the logo and choose one of the four names. Each correct answer adds one point. Keep
					playing for a new random logo, or reset to start again.
				</p>
				<p>The quiz is for entertainment. A logo or name alone does not prove that a crypto asset is genuine.</p>
			</section>
			<ExploreLinks />
		</main>
	);
}
