"use client";

import dynamic from "next/dynamic";

const KnowledgeGraphCanvas = dynamic(
  () => import("@cognicwium/graph-viz").then((mod) => mod.KnowledgeGraphCanvas),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[420px] w-full items-center justify-center rounded-xl border border-zinc-800 bg-zinc-950 text-xs text-zinc-500">
        Initializing 3D Knowledge Graph...
      </div>
    ),
  },
);

export function KnowledgeGraphSection() {
  return <KnowledgeGraphCanvas height={420} />;
}
