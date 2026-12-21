"use client";
import Image from "next/image";
import { useState } from "react";

import type { Coin } from "@/data/coins";
import { useGame } from "@/hooks/useGameState";

export const Playing = ({ coins }: { coins: Coin[] }) => {
	const { score, guess, currentOptions, currentCoin, next, reset } = useGame(coins);
	const [feedback, setFeedback] = useState("");

	const handleGuess = (coin: Coin) => {
		const correct = guess(coin);
		setFeedback(correct ? `Previous answer: ${currentCoin!.name}. Correct!` : `Previous answer: ${currentCoin!.name}.`);
		next();
	};

	return (
		<div className="flex flex-col w-full justify-center gap-8 text-center items-center">
			<p className="text-3xl font-bold my-0">Score: {score}</p>
			<p
				aria-live="polite"
				className="min-h-7 text-base">
				{feedback}
			</p>
			<div className="logo rounded-full w-[200px] h-[200px] overflow-hidden  shadow-2xl shadow-black/25 border-8">
				<Image
					alt="crypto logo"
					className="scale-[1.016] blur-[2px] bg-white border"
					height={200}
					src={currentCoin!.logoSrc}
					title="Don't cheat!"
					width={200}
				/>
			</div>
			<div className="grid grid-cols-2 gap-4 w-full">
				{currentOptions.map((coin, i) => (
					<button
						className={`answer ${i % 2 === 0 ? "ml-auto" : "mr-right"}`}
						key={coin?.logoSrc}
						onClick={() => handleGuess(coin!)}>
						<span className="max-w-[200px] truncate">{coin!.name}</span>
					</button>
				))}
			</div>
			<div className="flex gap-2">
				<button
					className="bg-red-700 opacity-50 hover:opacity-100"
					onClick={() => confirm("You will lose your progress!") && reset()}>
					Reset
				</button>
			</div>
		</div>
	);
};
