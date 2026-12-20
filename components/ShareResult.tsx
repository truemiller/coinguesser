import { Copy, Download, ExternalLink, Share2 } from "lucide-react";
import { useState } from "react";

import {
  formatResult,
  resultQuery,
  type ShareResult as Result,
} from "@/data/shareResult";

export function ShareResult({ result }: { result: Result }) {
  const [message, setMessage] = useState("");
  const query = resultQuery(result);
  const url = new URL(`/result?${query}`, window.location.origin).href;
  const description = `I got ${formatResult(result)} in CoinGuesser. Can you beat it?`;
  const post = new URL("https://twitter.com/intent/tweet");
  post.searchParams.set("text", description);
  post.searchParams.set("url", url);
  const canShare = typeof navigator.share === "function";

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setMessage("Link copied.");
    } catch {
      setMessage("Copy the link from the field below.");
    }
  }

  async function share() {
    try {
      await navigator.share({
        title: "CoinGuesser result",
        text: description,
        url,
      });
    } catch (error) {
      if (!(error instanceof DOMException && error.name === "AbortError")) {
        setMessage("Sharing is unavailable. You can copy the link instead.");
      }
    }
  }

  return (
    <>
      <h2 id="dialog-title">Share your result</h2>
      <p>{formatResult(result)}</p>
      <input
        className="share-link"
        aria-label="Result link"
        value={url}
        readOnly
        onFocus={(event) => event.currentTarget.select()}
      />
      <div className="share-actions">
        <button type="button" className="primary" onClick={() => void copy()}>
          <Copy size={17} aria-hidden="true" /> Copy link
        </button>
        {canShare && (
          <button
            type="button"
            className="text-button"
            onClick={() => void share()}
          >
            <Share2 size={17} aria-hidden="true" /> Share
          </button>
        )}
        <a
          className="text-button"
          href={post.href}
          target="_blank"
          rel="noopener noreferrer"
        >
          <ExternalLink size={17} aria-hidden="true" /> Post on X
        </a>
        <a
          className="text-button"
          href={`/result/card?${query}`}
          download="coinguesser-result.png"
        >
          <Download size={17} aria-hidden="true" /> Download PNG
        </a>
      </div>
      <div className="share-status" role="status">
        {message}
      </div>
    </>
  );
}
