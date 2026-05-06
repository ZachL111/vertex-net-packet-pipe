function equal<T>(actual: T, expected: T): void {
  if (actual !== expected) {
    throw new Error(`expected ${expected}, got ${actual}`);
  }
}

import { domainReviewLane, domainReviewScore } from "../src/domainReview";

const item = { signal: 63, slack: 33, drag: 18, confidence: 74 };
equal(domainReviewScore(item), 179);
equal(domainReviewLane(item), "ship");
