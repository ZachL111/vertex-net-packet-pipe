function equal<T>(actual: T, expected: T): void {
  if (actual !== expected) {
    throw new Error(`expected ${expected}, got ${actual}`);
  }
}

import { classify, score, Signal } from "../src/policy";

type FixtureCase = Signal & { name: string; score: number; decision: "accept" | "review" };

const cases: FixtureCase[] = [
  {
    "name": "case_1",
    "demand": 56,
    "capacity": 91,
    "latency": 8,
    "risk": 15,
    "weight": 11,
    "score": 115,
    "decision": "review"
  },
  {
    "name": "case_2",
    "demand": 85,
    "capacity": 83,
    "latency": 26,
    "risk": 24,
    "weight": 6,
    "score": 51,
    "decision": "review"
  },
  {
    "name": "case_3",
    "demand": 90,
    "capacity": 71,
    "latency": 8,
    "risk": 16,
    "weight": 7,
    "score": 144,
    "decision": "review"
  }
];

for (const item of cases) {
  equal(score(item), item.score);
  equal(classify(item), item.decision);
}
