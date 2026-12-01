import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { KnowledgeGraphCanvas } from "./KnowledgeGraphCanvas";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <main style={{ maxWidth: 1080, margin: "0 auto", padding: "32px 20px" }}>
      <h1 style={{ fontSize: 22, fontWeight: 600, marginBottom: 8 }}>
        CognicWium — 3D Knowledge Graph Workbench
      </h1>
      <p style={{ color: "#a1a1aa", fontSize: 14, marginBottom: 20 }}>
        Interactive React Three Fiber preview of linked Problems, Subproblems, Hypotheses, Experiments, Evidence, Discoveries, and Solutions.
      </p>
      <KnowledgeGraphCanvas height={560} />
    </main>
  </StrictMode>,
);
