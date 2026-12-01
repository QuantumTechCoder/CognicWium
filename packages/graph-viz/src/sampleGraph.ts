import type { EntityKind, KnowledgeGraphData } from "@cognicwium/shared-types";

export const ENTITY_COLORS: Record<EntityKind, string> = {
  problem: "#3b82f6",
  subproblem: "#60a5fa",
  hypothesis: "#a855f7",
  evidence: "#10b981",
  experiment: "#f59e0b",
  discovery: "#ec4899",
  research_room: "#06b6d4",
  contribution: "#6366f1",
  solution: "#22c55e",
  contributor: "#94a3b8",
};

export const SAMPLE_KNOWLEDGE_GRAPH: KnowledgeGraphData = {
  nodes: [
    {
      id: "prob-1",
      label: "Room-Temp Atmospheric Water Harvesting",
      kind: "problem",
      summary: "Root problem: low-energy atmospheric moisture capture in arid climates.",
      position: [0, 1.8, 0],
    },
    {
      id: "sub-1",
      label: "MOF Desorption Kinetics",
      kind: "subproblem",
      summary: "Subproblem: reducing thermal energy needed for water release.",
      position: [-2.2, 0.5, 0.8],
    },
    {
      id: "hyp-1",
      label: "Bimetallic Pore Tuning",
      kind: "hypothesis",
      summary: "Hypothesis: Zn-Cu doping lowers desorption enthalpy by 18%.",
      position: [-1.4, -1.0, 1.4],
    },
    {
      id: "exp-1",
      label: "TGA Cycling Bench #14",
      kind: "experiment",
      summary: "Experiment: 500-cycle thermogravimetric adsorption/desorption run.",
      position: [0.8, -1.4, 1.0],
    },
    {
      id: "evi-1",
      label: "Isotherm Dataset v2",
      kind: "evidence",
      summary: "Evidence: verified 22% faster release at 42 C.",
      position: [2.2, -0.4, 0.2],
    },
    {
      id: "disc-1",
      label: "Solar-Direct Release Window",
      kind: "discovery",
      summary: "Discovery: passive solar heating suffices without active condensers.",
      position: [1.6, 1.1, -1.0],
    },
    {
      id: "sol-1",
      label: "Open-Hardware Harvester Spec",
      kind: "solution",
      summary: "Solution: reproducible modular collector blueprint.",
      position: [-0.2, 0.2, -2.0],
    },
  ],
  edges: [
    { id: "e1", source: "prob-1", target: "sub-1", relation: "decomposes" },
    { id: "e2", source: "sub-1", target: "hyp-1", relation: "proposes" },
    { id: "e3", source: "hyp-1", target: "exp-1", relation: "tests" },
    { id: "e4", source: "exp-1", target: "evi-1", relation: "yields" },
    { id: "e5", source: "evi-1", target: "hyp-1", relation: "supports" },
    { id: "e6", source: "evi-1", target: "disc-1", relation: "yields" },
    { id: "e7", source: "disc-1", target: "sol-1", relation: "solves" },
  ],
};
