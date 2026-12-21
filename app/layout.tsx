import "@/styles/globals.css";

import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
	description: "Play a crypto logo quiz and discover how to recognise cryptocurrency symbols.",
	title: "Crypto Logo Quiz: Guess the Cryptocurrency | CoinGuesser",
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en">
			<body>
				{children}
				<footer className="site-footer">
					<nav aria-label="Footer">
						<Link href="/privacy">Privacy</Link>
						<Link href="/legal">Legal and logo credits</Link>
					</nav>
					<p>
						© {new Date().getFullYear()} <a href="https://truemiller.com">Josh (truemiller)</a>. Third-party logos
						belong to their respective owners.
					</p>
				</footer>
			</body>
		</html>
	);
}
