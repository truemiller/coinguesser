import { ArrowRight, Download } from "lucide-react";
import type { Metadata } from "next";
import { headers } from "next/headers";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { formatResult, parseResult, resultQuery } from "@/data/shareResult";

type Props = {
  searchParams: Promise<{ result?: string | string[] }>;
};

async function getOrigin() {
  const requestHeaders = await headers();
  const host = requestHeaders.get("host") ?? "localhost:3000";
  const scheme =
    requestHeaders.get("x-forwarded-proto") === "http" ? "http" : "https";
  return new URL(`${scheme}://${host}`);
}

export async function generateMetadata({
  searchParams,
}: Props): Promise<Metadata> {
  const result = parseResult((await searchParams).result);
  if (!result) return {};
  const title = `${formatResult(result)} | CoinGuesser`;
  const description =
    "Can you beat this score in the CoinGuesser crypto logo arcade?";
  const query = resultQuery(result);
  const image = {
    url: `/result/card?${query}`,
    alt: title,
    width: 2400,
    height: 1260,
    type: "image/png",
  };
  return {
    title,
    description,
    metadataBase: await getOrigin(),
    robots: { index: false, follow: true },
    openGraph: { title, description, url: `/result?${query}`, images: [image] },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

export default async function SharedResult({ searchParams }: Props) {
  const result = parseResult((await searchParams).result);
  if (!result) notFound();
  const image = `/result/card?${resultQuery(result)}`;

  return (
    <main className="shared-result shell">
      <section className="results panel">
        <p className="eyebrow">COINGUESSER RESULT</p>
        <h1>{formatResult(result)}</h1>
        <Image
          src={image}
          width={2400}
          height={1260}
          alt={`CoinGuesser result card showing ${formatResult(result)}`}
          unoptimized
        />
        <div className="hero-actions results-actions">
          <Link className="primary" href="/">
            Play CoinGuesser <ArrowRight size={18} aria-hidden="true" />
          </Link>
          <a
            className="text-button"
            href={image}
            download="coinguesser-result.png"
          >
            <Download size={18} aria-hidden="true" /> Download PNG
          </a>
        </div>
      </section>
    </main>
  );
}
