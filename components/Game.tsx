"use client";

import { Playing } from "@/components/Playing";
import { WaitingToStart } from "@/components/WaitingToStart";
import { GameState, GameStateProvider } from "@/context/GameStateProvider";
import { COINS, type Coin } from "@/data/coins";
import { useGame } from "@/hooks/useGameState";

function GameContent({ coins }: { coins: Coin[] }) {
	const { gameState } = useGame(coins);
	return gameState === GameState.Playing ? <Playing coins={coins} /> : <WaitingToStart coins={coins} />;
}

export function Game({ coins = COINS }: { coins?: Coin[] }) {
	return (
		<GameStateProvider>
			<div className="game-panel">
				<GameContent coins={coins} />
			</div>
		</GameStateProvider>
	);
}
