import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
	description: "How CoinGuesser handles game progress and requests for logo images.",
	title: "Privacy | CoinGuesser",
};

export default function PrivacyPage() {
	return (
		<main className="legal-page">
			<h1>Privacy</h1>
			<p>CoinGuesser is operated by Josh (truemiller).</p>
			<h2>Playing the game</h2>
			<p>
				Your score and answers are held in the page&apos;s memory while you play. The game does not provide accounts or
				submit your answers to a game server. Refreshing or closing the page clears that game state.
			</p>
			<h2>Website requests and images</h2>
			<p>
				Loading the site sends requests to its hosting infrastructure. The hosting provider may process technical
				information such as your IP address and request details to deliver and protect the site. Coin logos are sourced
				from CoinMarketCap and may be fetched by the site&apos;s image service or your browser, depending on how the
				site is hosted.
			</p>
			<p>
				CoinGuesser&apos;s application code does not add analytics or advertising cookies. Hosting infrastructure and
				third-party services may operate separately from the game code.
			</p>
			<h2>Questions</h2>
			<p>
				For privacy questions or requests, contact Josh through <a href="https://truemiller.com">truemiller.com</a>. You
				can also learn about your information rights from the{" "}
				<a href="https://ico.org.uk/for-the-public/">Information Commissioner&apos;s Office</a>.
			</p>
			<p>
				<Link href="/">Back to the game</Link>
			</p>
		</main>
	);
}
