"use client";

import dynamic from "next/dynamic";

const ShortGameApp = dynamic(() => import("@/components/ShortGameApp"), {
  ssr: false,
  loading: () => (
    <div className="flex min-h-screen items-center justify-center bg-zinc-100 text-zinc-900">
      <p className="text-lg font-semibold">Loading Short Game Master...</p>
    </div>
  ),
});

export default function Home() {
  return <ShortGameApp />;
}
