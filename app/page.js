"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
  const [url, setUrl] = useState("");
  const router = useRouter();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (url) {
      // Basic URL validation
      let formattedUrl = url;
      if (!/^https?:\/\//i.test(url)) {
        if (url.startsWith('localhost') || url.startsWith('127.0.0.1')) {
          formattedUrl = `http://${url}`;
        } else {
          formattedUrl = `https://${url}`;
        }
      }
      router.push(`/viewer?url=${encodeURIComponent(formattedUrl)}`);
    }
  };

  return (
    <div className="flex flex-col flex-1 items-center justify-center min-h-screen bg-black font-sans">
      <main className="flex flex-col items-center justify-center w-full max-w-md p-8 rounded-2xl bg-zinc-900 border border-zinc-800 shadow-2xl">
        <h1 className="text-3xl font-bold mb-6 text-white text-center">
          URL Viewer
        </h1>
        <p className="text-zinc-400 mb-8 text-center">
          Paste a URL below to view it in a clean, black environment for screen recording.
        </p>

        <form onSubmit={handleSubmit} className="w-full flex flex-col gap-4">
          <input
            type="text"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://example.com"
            className="w-full px-4 py-3 rounded-lg bg-black border border-zinc-700 text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-white transition-all"
            required
          />
          <button
            type="submit"
            className="w-full px-4 py-3 bg-white text-black font-semibold rounded-lg hover:bg-zinc-200 transition-colors"
          >
            Open Viewer
          </button>
        </form>
      </main>
    </div>
  );
}
