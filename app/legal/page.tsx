import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
	description: "Information about CoinGuesser, its logo sources and third-party trademarks.",
	title: "Legal and logo credits | CoinGuesser",
};

export default function LegalPage() {
	return (
		<main className="legal-page">
			<h1>Legal and logo credits</h1>
			<h2>Entertainment only</h2>
			<p>
				CoinGuesser is an independent game for entertainment. It is not financial, investment or trading advice. A coin
				appearing in the game is not an endorsement or recommendation.
			</p>
			<h2>Logos and trademarks</h2>
			<p>
				Cryptocurrency names, logos and other marks belong to their respective owners. CoinGuesser uses them to identify
				the subjects of the quiz. The game&apos;s coin names and logo image sources were collected from{" "}
				<a href="https://coinmarketcap.com">CoinMarketCap</a>.
			</p>
			<p>
				CoinGuesser is not affiliated with, sponsored by or endorsed by CoinMarketCap or the projects and owners
				represented in the game.
			</p>
			<h2>Copyright and enquiries</h2>
			<p>
				CoinGuesser&apos;s original site content and game code are © Josh (truemiller). This does not claim ownership of
				third-party logos or trademarks. For an enquiry or a concern about a logo, please contact Josh through{" "}
				<a href="https://truemiller.com">truemiller.com</a>.
			</p>
			<p>
				<Link href="/">Back to the game</Link>
			</p>
		</main>
	);
}
