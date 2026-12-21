import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Game } from "@/components/Game";
import { coinsForQuiz, QUIZZES } from "@/data/quizzes";

export function generateStaticParams() {
	return QUIZZES.map(({ slug }) => ({ category: slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }): Promise<Metadata> {
	const { category } = await params;
	const quiz = QUIZZES.find(({ slug }) => slug === category);
	return quiz ? { description: quiz.description, title: `${quiz.title} | CoinGuesser` } : {};
}

export default async function QuizPage({ params }: { params: Promise<{ category: string }> }) {
	const { category } = await params;
	const quiz = QUIZZES.find(({ slug }) => slug === category);
	if (!quiz) notFound();
	const coins = coinsForQuiz(quiz.names);
	return (
		<main className="content-page">
			<header className="page-heading">
				<p className="eyebrow">
					<Link href="/">CoinGuesser</Link>
				</p>
				<h1>{quiz.title}</h1>
				<p>{quiz.description}</p>
			</header>
			<Game
				coins={coins}
				key={quiz.slug}
			/>
			<section className="content-section">
				<h2>How to play</h2>
				<p>
					Choose the name that matches each logo. Correct answers add one point; the next logo appears after every
					guess. Reset whenever you want to start over.
				</p>
				<p>
					This selection includes {coins.map((coin) => coin.name).join(", ")}. Logos and names can change, so the quiz
					is not a way to verify an asset.
				</p>
				<p>
					<Link href="/guides/crypto-logo-guide">Read the crypto logo identification guide</Link> or{" "}
					<Link href="/">explore all quizzes</Link>.
				</p>
			</section>
		</main>
	);
}
