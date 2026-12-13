import { mkdirSync, writeFileSync } from "node:fs";

// A worn-out wallet's one-star Yelp review of its owner's spending.
// Built from three parts so the voice stays in order: the rating, the
// complaint, then the receipt of last month's worst spending.
const RATING = "One star.";
const COMPLAINT = "He treats me like an ATM with feelings.";
const RECEIPT =
  "Last month: a $90 candle, a $12 app to track the candle, and nothing for lunch.";
const SIGN_OFF = "I am tired.";

const line = [RATING, COMPLAINT, RECEIPT, SIGN_OFF].join(" ");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
