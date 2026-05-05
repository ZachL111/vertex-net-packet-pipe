import * as assert from "node:assert/strict";
import { classify, score, Signal } from "../src/policy";

const cases: Array<Signal & { score: number; decision: "accept" | "review" }> = [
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
  assert.equal(score(item), item.score);
  assert.equal(classify(item), item.decision);
}
