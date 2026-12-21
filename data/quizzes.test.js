import { describe, expect, test } from "bun:test";
import { coinsForQuiz, QUIZZES } from "./quizzes";

describe("curated quizzes", () => {
	for (const quiz of QUIZZES) {
		test(`${quiz.slug} has a distinct logo for every named coin`, () => {
			const coins = coinsForQuiz(quiz.names);
			expect(coins.length).toBe(quiz.names.length);
			expect(new Set(coins.map((coin) => coin.logoSrc)).size).toBe(coins.length);
			expect(coins.length).toBeGreaterThanOrEqual(4);
		});
	}
});
