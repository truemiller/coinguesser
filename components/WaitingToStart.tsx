"use client";
import type { Coin } from "@/data/coins";
import { useGame } from "@/hooks/useGameState";

export const WaitingToStart = ({ coins }: { coins: Coin[] }) => {
	const { start: handleStart } = useGame(coins);

	return (
		<div className="flex flex-col justify-center items-center gap-4">
			<button
				className="text-xl bg-green-700 p-3 px-5"
				onClick={() => handleStart()}>
				Start quiz
			</button>
		</div>
	);
};
