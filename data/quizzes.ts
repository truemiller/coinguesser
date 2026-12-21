import { COINS } from "@/data/coins";

export const QUIZZES = [
	{
		description: "Start with familiar cryptocurrency logos, including Bitcoin, Ethereum and Solana.",
		names: ["Bitcoin", "Ethereum", "Solana", "XRP", "Dogecoin", "Cardano", "TRON", "Avalanche", "Tether", "BNB"],
		slug: "beginner",
		title: "Beginner Crypto Logo Quiz",
	},
	{
		description: "Can you tell Dogecoin, Shiba Inu, Pepe and other meme coin logos apart?",
		names: ["Dogecoin", "Shiba Inu", "Pepe", "dogwifhat", "Bonk", "FLOKI"],
		slug: "meme-coins",
		title: "Meme Coin Logo Quiz",
	},
	{
		description: "Test your memory with a selection of altcoin logos beyond Bitcoin and Ethereum.",
		names: [
			"Chainlink",
			"Uniswap",
			"Arbitrum",
			"Aave",
			"Maker",
			"Injective",
			"Render",
			"Optimism",
			"Arweave",
			"The Graph",
			"Fantom",
			"Celestia",
		],
		slug: "altcoins",
		title: "Altcoin Logo Quiz",
	},
] as const;

export function coinsForQuiz(names: readonly string[]) {
	return names.flatMap((name) => {
		const coin = COINS.find((candidate) => candidate.name === name);
		return coin ? [coin] : [];
	});
}
