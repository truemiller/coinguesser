import Link from "next/link";
import { QUIZZES } from "@/data/quizzes";

export function ExploreLinks() {
	return (
		<>
			<section className="content-section">
				<h2>Choose a crypto logo quiz</h2>
				<div className="link-grid">
					{QUIZZES.map((quiz) => (
						<Link
							className="link-card"
							href={`/quiz/${quiz.slug}`}
							key={quiz.slug}>
							<strong>{quiz.title}</strong>
							<span>{quiz.description}</span>
						</Link>
					))}
				</div>
			</section>
			<section className="content-section">
				<h2>Learn about crypto logos</h2>
				<div className="link-grid">
					<Link
						className="link-card"
						href="/guides/crypto-logo-guide">
						<strong>Crypto logo identification guide</strong>
						<span>Recognise familiar symbols and compare easily confused logos.</span>
					</Link>
					<Link
						className="link-card"
						href="/guides/crypto-ticker-symbols">
						<strong>Crypto ticker symbols explained</strong>
						<span>Understand names, tickers and why they are not unique identifiers.</span>
					</Link>
					<Link
						className="link-card"
						href="/guides/why-crypto-logos-change">
						<strong>Why crypto logos change</strong>
						<span>Understand rebrands and why older marks can remain online.</span>
					</Link>
					<Link
						className="link-card"
						href="/guides/check-a-crypto-token">
						<strong>How to check a crypto token</strong>
						<span>Compare the network and contract address before taking action.</span>
					</Link>
				</div>
			</section>
		</>
	);
}
