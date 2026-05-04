"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import Link from "next/link";

function ViewerContent() {
  const searchParams = useSearchParams();
  const url = searchParams.get("url");

  if (!url) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-black text-white p-4">
        <h1 className="text-2xl font-bold mb-4">No URL provided</h1>
        <Link href="/" className="px-4 py-2 bg-white text-black rounded-lg">
          Go Back
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-black">
      {/* Optional Top Bar for going back, you can hide this during recording if needed,
          but for now we'll put a subtle back button in the corner */}
      <div className="absolute top-4 left-4 z-10 opacity-20 hover:opacity-100 transition-opacity">
        <Link href="/" className="px-3 py-1 bg-white text-black text-sm rounded-md">
          ← Back
        </Link>
      </div>

      <div className="w-full h-screen flex items-center justify-center">
        <iframe
          src={url}
          className="w-[90vw] h-[90vh] md:w-[1280px] md:h-[720px] bg-white border border-zinc-800 shadow-[0_0_50px_rgba(255,255,255,0.1)] rounded-xl overflow-hidden"
          title="Website Viewer"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>
      </div>
    </div>
  );
}

export default function ViewerPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-black flex items-center justify-center text-white">Loading...</div>}>
      <ViewerContent />
    </Suspense>
  );
}
