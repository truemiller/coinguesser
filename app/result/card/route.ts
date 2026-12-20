import sharp from "sharp";

import { parseResult, type ShareResult } from "@/data/shareResult";

export const runtime = "nodejs";

function cardSvg({ correct, played }: ShareResult) {
  const count = `${correct.toLocaleString("en")} / ${played.toLocaleString("en")}`;
  const fontSize = Math.min(142, Math.floor(600 / (count.length * 0.6)));
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="background" x2="100%" y2="100%">
      <stop stop-color="#17131f"/><stop offset="1" stop-color="#322352"/>
    </linearGradient>
    <linearGradient id="gold" x2="95%" y2="100%">
      <stop stop-color="#fff4bd"/><stop offset="1" stop-color="#ffab75"/>
    </linearGradient>
    <pattern id="grid" width="36" height="36" patternUnits="userSpaceOnUse">
      <path d="M36 0H0v36" fill="none" stroke="#c7b7ff" opacity=".16"/>
    </pattern>
  </defs>
  <rect width="1200" height="630" fill="url(#background)"/>
  <path d="M720 0h480v630H720z" fill="url(#grid)"/>
  <rect x="36" y="36" width="1128" height="558" rx="34" fill="none" stroke="#6e598b" stroke-width="2"/>
  <g transform="translate(950 315) rotate(-15)">
    <circle r="170" fill="none" stroke="#a089c8" opacity=".45"/>
    <circle r="145" fill="none" stroke="#a089c8" opacity=".4"/>
    <circle cx="10" cy="16" r="114" fill="#a8583c"/>
    <circle r="114" fill="url(#gold)" stroke="#ffc689" stroke-width="7"/>
    <circle r="94" fill="none" stroke="#b16a45" stroke-width="2" stroke-dasharray="6 5"/>
    <path d="m-46 1 29 29 62-69" fill="none" stroke="#783d34" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/>
  </g>
  <g font-family="DejaVu Sans, Arial, sans-serif">
    <text x="88" y="139" fill="#f7f4fa" font-size="43" font-weight="700">Coin<tspan fill="#c7b7ff">Guesser</tspan></text>
    <text x="90" y="231" fill="#c7b7ff" font-size="22" font-weight="700" letter-spacing="4">CRYPTO LOGO ARCADE</text>
    <text x="80" y="389" fill="#e1ff79" font-size="${fontSize}" font-weight="700">${count}</text>
    <text x="90" y="456" fill="#fff4fa" font-size="31" font-weight="700" letter-spacing="4">CORRECT ANSWERS</text>
    <text x="90" y="534" fill="#c7b7ff" font-size="24">Can you beat this score?</text>
  </g>
</svg>`;
}

export async function GET(request: Request) {
  const result = parseResult(new URL(request.url).searchParams.get("result"));
  if (!result) return new Response("Invalid result", { status: 400 });

  const png = await sharp(Buffer.from(cardSvg(result)), { density: 144 })
    .png()
    .toBuffer();
  return new Response(new Uint8Array(png), {
    headers: {
      "Content-Type": "image/png",
      "Cache-Control": "public, max-age=86400, immutable",
    },
  });
}
