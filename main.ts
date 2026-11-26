// The Funniest Excuse for Skipping a Meeting
// make.fun bounty u-mfnakmal-the-funniest-excuse-for-skipping-a-meeting-5cecf163
//
// Writes a single original one-line excuse (140 characters, under the
// 200-character cap) to /output/entry.txt.
//
// The joke, designed from scratch: the sharpest, most relatable way out of
// a pointless meeting is to be pulled into the one meeting everyone
// secretly wishes existed — the meeting about why there are too many
// meetings — and to admit, with a straight face, that for once that one
// sounds important. Meta-irony, no stock wifi/cat/dentist excuse, one
// tight line, no throat-clearing.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Sorry, I can't make this one \u2014 I've been invited to a meeting about why we have too many meetings, and for once that one sounds important.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
