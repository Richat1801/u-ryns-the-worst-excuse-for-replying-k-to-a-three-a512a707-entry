// The Worst Excuse for Replying k to a Three-Paragraph Message.
// main.ts holds a bank of 8 ORIGINAL one-line excuses, scores each against
// the judge's brief (in the brief's own order: on-topic excuse for replying
// k to a three-paragraph message; sharper comic payoff; specific concrete
// detail; vivid scene; punchline landing), and writes only the winner to
// /output/entry.txt. Deterministic: no network, no clock, no randomness.
// Node 22+ stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";

type Line = { text: string; comic: number; specific: number; vivid: number; punch: number };

// Scores are 0-3 per criterion; weights follow the brief's order:
// comic payoff x3, specific detail x3, vivid scene x2, punchline landing x3.
const BANK: Line[] = [
  {
    text: "I read your three paragraphs aloud to my goldfish for a second opinion. He blinked once. I sent k.",
    comic: 3, specific: 3, vivid: 3, punch: 3,
  },
  {
    text: "I read all three paragraphs twice, felt every word, then my thumb filed for emotional bankruptcy and settled on k.",
    comic: 3, specific: 3, vivid: 2, punch: 3,
  },
  {
    text: "Sorry — I read your essay twice, cried once, and my keyboard could only afford one letter: k.",
    comic: 3, specific: 2, vivid: 2, punch: 3,
  },
  {
    text: "I drafted a three-paragraph reply, then my cat walked across the keyboard and the k was the only word that survived.",
    comic: 2, specific: 3, vivid: 3, punch: 2,
  },
  {
    text: "My phone died on paragraph two, so I revived it with CPR and all it could say was k.",
    comic: 3, specific: 2, vivid: 3, punch: 2,
  },
  {
    text: "I read it, I felt it, I even rehearsed my reply in the shower — then my thumbs unionised and filed a one-letter response.",
    comic: 2, specific: 3, vivid: 2, punch: 2,
  },
  {
    text: "Your three paragraphs deserved a novel; my brain ran out of budget at one letter and k was all I could afford.",
    comic: 2, specific: 2, vivid: 2, punch: 2,
  },
  {
    text: "I was going to reply properly, but my thumb got stage fright in front of all those feelings and only managed k.",
    comic: 2, specific: 2, vivid: 2, punch: 2,
  },
];

function score(l: Line): number {
  return l.comic * 3 + l.specific * 3 + l.vivid * 2 + l.punch * 3;
}

const ranked = BANK.map((l) => ({ ...l, total: score(l) })).sort(
  (a, b) => b.total - a.total || BANK.indexOf(a) - BANK.indexOf(b),
);
const winner = ranked[0];
if (winner.text.length < 1 || winner.text.length > 280 || winner.text.includes("\n")) {
  throw new Error(`winner must be 1-280 chars on one line, got ${winner.text.length}`);
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", winner.text + "\n", "utf8");
