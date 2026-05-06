import * as assert from "node:assert/strict";
import { domainReviewLane, domainReviewScore } from "../src/domainReview";

const item = { signal: 63, slack: 33, drag: 18, confidence: 74 };
assert.equal(domainReviewScore(item), 179);
assert.equal(domainReviewLane(item), "ship");
