/**
 * Core CognicWium interconnected knowledge domain entities.
 * Problems are decomposable into Subproblems and linked to Hypotheses,
 * Evidence, Experiments, Discoveries, Research Rooms, Contributions,
 * Solutions, and Contributors.
 */

export type EntityKind =
  | "problem"
  | "subproblem"
  | "hypothesis"
  | "evidence"
  | "experiment"
  | "discovery"
  | "research_room"
  | "contribution"
  | "solution"
  | "contributor";

export type ProblemStatus = "open" | "investigating" | "synthesized" | "solved" | "archived";
export type HypothesisStatus = "proposed" | "testing" | "supported" | "refuted" | "inconclusive";
export type ExperimentStatus = "planned" | "running" | "completed" | "failed";

export interface BaseEntity {
  id: string;
  created_at: string;
  updated_at: string;
}

export interface Contributor extends BaseEntity {
  username: string;
  display_name: string | null;
  avatar_url: string | null;
  bio: string | null;
}

export interface Problem extends BaseEntity {
  title: string;
  summary: string;
  status: ProblemStatus;
  domain_tags: string[];
  parent_problem_id: string | null;
  created_by_id: string;
}

export interface Hypothesis extends BaseEntity {
  problem_id: string;
  statement: string;
  assumptions: string[];
  status: HypothesisStatus;
  confidence_score: number | null;
  created_by_id: string;
}

export interface Evidence extends BaseEntity {
  hypothesis_id: string;
  title: string;
  kind: "observation" | "dataset" | "citation" | "artifact";
  summary: string;
  source_url: string | null;
  supports_hypothesis: boolean | null;
  created_by_id: string;
}

export interface Experiment extends BaseEntity {
  hypothesis_id: string;
  title: string;
  protocol: string;
  status: ExperimentStatus;
  outcome_summary: string | null;
  created_by_id: string;
}

export interface Discovery extends BaseEntity {
  problem_id: string;
  title: string;
  summary: string;
  evidence_ids: string[];
  created_by_id: string;
}

export interface ResearchRoom extends BaseEntity {
  problem_id: string;
  name: string;
  description: string;
  is_public: boolean;
}

export interface Contribution extends BaseEntity {
  contributor_id: string;
  target_kind: EntityKind;
  target_id: string;
  action: string;
  summary: string;
}

export interface Solution extends BaseEntity {
  problem_id: string;
  title: string;
  summary: string;
  discovery_ids: string[];
  repository_url: string | null;
  created_by_id: string;
}
