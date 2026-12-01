import type { EntityKind } from "./domain.js";

export interface KnowledgeNode {
  id: string;
  label: string;
  kind: EntityKind;
  summary?: string;
  position?: [number, number, number];
}

export interface KnowledgeEdge {
  id: string;
  source: string;
  target: string;
  relation: "decomposes" | "proposes" | "supports" | "refutes" | "tests" | "yields" | "solves";
}

export interface KnowledgeGraphData {
  nodes: KnowledgeNode[];
  edges: KnowledgeEdge[];
}
