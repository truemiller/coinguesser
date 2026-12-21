import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

const guides = {
	"check-a-crypto-token": {
		content: (
			<>
				<p>
					A matching logo, name or ticker does not prove that a token is genuine. Anyone can make a token imitate
					another one. Before interacting with a token, compare the full contract address and network against the
					project&apos;s official information.
				</p>
				<h2>Check the network and contract</h2>
				<ol>
					<li>
						Find the project through an official website or channel you already trust; do not follow an unsolicited
						link.
					</li>
					<li>
						Find the token&apos;s published contract address for the network you intend to use. A contract address
						identifies a deployed token contract on that network.
					</li>
					<li>
						Compare the complete address and network with the asset in your wallet or application. Do not compare only
						the first and last characters.
					</li>
					<li>
						If the information does not match, or you cannot verify the official source, stop and investigate before
						interacting.
					</li>
				</ol>
				<p>
					Native coins and tokens are not always identified in the same way, and an address match alone does not assess
					an asset&apos;s risks or guarantee safety. Unexpected tokens can be bait; avoid links embedded in their names.
				</p>
				<p>
					For further detail, see{" "}
					<a href="https://ethereum.org/guides/how-to-id-scam-tokens/">ethereum.org&apos;s scam token guide</a> and its{" "}
					<a href="https://ethereum.org/security/scams/">security guidance</a>. This page is educational and is not
					financial advice.
				</p>
				<p>
					Learn the difference between names and abbreviations in{" "}
					<Link href="/guides/crypto-ticker-symbols">crypto ticker symbols explained</Link>, or return to{" "}
					<Link href="/">the game</Link>.
				</p>
			</>
		),
		description:
			"Use the network and contract address to investigate a token instead of relying on its logo or ticker.",
		title: "How to Check a Crypto Token",
	},
	"crypto-logo-guide": {
		content: (
			<>
				<p>
					Start with the shape, then check the name and ticker. Bitcoin is commonly represented by an orange circle with
					a white, slanted B; Ethereum uses a faceted diamond shape. These are memory aids, not proof that an asset is
					genuine.
				</p>
				<h2>Look for a distinctive shape</h2>
				<p>
					Bitcoin&apos;s B and Ethereum&apos;s diamond are different silhouettes even when colour is missing. Solana
					commonly uses three horizontal bars, while Dogecoin uses a dog image. Compare the whole mark rather than
					relying on one colour or letter.
				</p>
				<p>
					In the game, images come from CoinMarketCap&apos;s coin listings. See its pages for{" "}
					<a href="https://coinmarketcap.com/currencies/bitcoin/">Bitcoin</a>,{" "}
					<a href="https://coinmarketcap.com/currencies/ethereum/">Ethereum</a>,{" "}
					<a href="https://coinmarketcap.com/currencies/solana/">Solana</a> and{" "}
					<a href="https://coinmarketcap.com/currencies/dogecoin/">Dogecoin</a> for examples.
				</p>
				<h2>Similar names do not mean the same asset</h2>
				<p>
					Bitcoin and Bitcoin Cash are different assets; Ethereum and Ethereum Classic are different too. A familiar
					word in a name is a clue to investigate, not a guarantee of identity or affiliation.
				</p>
				<h2>Check before using a token</h2>
				<p>
					Names, tickers and logos can be copied. For tokens on a blockchain, compare the network and full contract
					address against the project&apos;s official information.{" "}
					<Link href="/guides/check-a-crypto-token">Read the token-checking guide</Link> for the steps and limits.
				</p>
				<p>
					Ready to practise? Try the <Link href="/quiz/beginner">beginner logo quiz</Link> or the{" "}
					<Link href="/quiz/altcoins">altcoin quiz</Link>.
				</p>
			</>
		),
		description: "Learn to recognise familiar cryptocurrency logos and distinguish similar names and symbols.",
		title: "Crypto Logo Identification Guide",
	},
	"crypto-ticker-symbols": {
		content: (
			<>
				<p>
					A ticker is a short label used to refer to an asset. For example, BTC is the ticker for Bitcoin and ETH is
					commonly used for ether. A ticker makes a list easier to scan, but it is not a unique identifier.
				</p>
				<h2>Name, network and ticker</h2>
				<p>
					The name identifies what people call an asset or project; the ticker is its abbreviation. Ethereum is the
					network, while ether is its native currency and ETH its ticker, as explained by{" "}
					<a href="https://ethereum.org/about/">ethereum.org</a>. Listings can use the same short labels in different
					contexts.
				</p>
				<h2>Why the ticker is not enough</h2>
				<p>
					Someone can create a token with a copied name or symbol. For a token, check the blockchain network and its
					complete contract address using information reached through the project&apos;s official channels. The{" "}
					<a href="https://ethereum.org/guides/how-to-id-scam-tokens/">ethereum.org guide to scam tokens</a> explains
					this distinction.
				</p>
				<p>
					For a practical checklist, read <Link href="/guides/check-a-crypto-token">how to check a crypto token</Link>.
					To practise recognising names and logos, try the <Link href="/quiz/beginner">beginner quiz</Link>.
				</p>
			</>
		),
		description: "Learn the difference between a cryptocurrency name and ticker, with examples and identity checks.",
		title: "Crypto Ticker Symbols Explained",
	},
	"why-crypto-logos-change": {
		content: (
			<>
				<p>
					A crypto project may update its visual identity, and a listing or wallet may continue to show an older image.
					A different-looking logo can therefore be a prompt to investigate; it is not, by itself, proof of either a
					legitimate rebrand or a scam.
				</p>
				<h2>What can change?</h2>
				<p>
					A project can change colours, typography or its symbol. Its name or ticker may also change. Images are copied
					across websites and apps, so those surfaces may not all update at the same time.
				</p>
				<h2>How to check a change</h2>
				<p>
					Find the project through an official channel you already trust and look for its own announcement or current
					branding. Compare the network and contract address as well as the name and logo. Do not rely on an image in a
					message or an unsolicited token in a wallet.
				</p>
				<p>
					Our quiz uses a bundled list and CoinMarketCap image sources, so it can also become outdated. See{" "}
					<a href="https://ethereum.org/security/scams/">ethereum.org&apos;s scam guidance</a> and our{" "}
					<Link href="/guides/check-a-crypto-token">token-checking guide</Link> before taking action.
				</p>
				<p>
					Practise with the <Link href="/quiz/meme-coins">meme coin quiz</Link> or return to{" "}
					<Link href="/">all quizzes</Link>.
				</p>
			</>
		),
		description: "Understand crypto rebrands, old logo images and how to check the asset behind a mark.",
		title: "Why Crypto Logos Change",
	},
} satisfies Record<string, { title: string; description: string; content: React.ReactNode }>;

type GuideSlug = keyof typeof guides;

function findGuide(slug: string) {
	return Object.hasOwn(guides, slug) ? guides[slug as GuideSlug] : undefined;
}

export function generateStaticParams() {
	return Object.keys(guides).map((guide) => ({ guide }));
}

export async function generateMetadata({ params }: { params: Promise<{ guide: string }> }): Promise<Metadata> {
	const guide = findGuide((await params).guide);
	return guide ? { description: guide.description, title: `${guide.title} | CoinGuesser` } : {};
}

export default async function GuidePage({ params }: { params: Promise<{ guide: string }> }) {
	const guide = findGuide((await params).guide);
	if (!guide) notFound();
	return (
		<main className="content-page guide-page">
			<header className="page-heading">
				<p className="eyebrow">
					<Link href="/">CoinGuesser</Link> / Guides
				</p>
				<h1>{guide.title}</h1>
				<p>{guide.description}</p>
			</header>
			<article className="content-section">{guide.content}</article>
		</main>
	);
}
