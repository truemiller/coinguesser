export type ShareResult = { correct: number; played: number };

export function parseResult(value: string | string[] | null | undefined) {
  if (
    typeof value !== "string" ||
    !/^(0|[1-9][0-9]{0,8})-[1-9][0-9]{0,8}$/.test(value)
  ) {
    return null;
  }
  const [correct, played] = value.split("-").map(Number);
  return correct <= played ? { correct, played } : null;
}

export function resultQuery({ correct, played }: ShareResult) {
  return `result=${correct}-${played}`;
}

export function formatResult({ correct, played }: ShareResult) {
  return `${correct.toLocaleString("en")} out of ${played.toLocaleString("en")} correct`;
}
