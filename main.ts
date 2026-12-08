import { writeFileSync } from "node:fs";

const pitch = [
  "Name: Nine Floors, No Living Passengers",
  "Hook: You run a haunted hotel elevator where three ghosts board each ride, each gives two clues about its true floor, and exactly one clue is a lie.",
  'Core loop: In the first 30 seconds, read six clues ("above the ballroom", "never below 7"), tap three floors in stop order, hit GO, then watch each ghost sigh or rattle the cage as doors open and reorder the remaining stops.',
  "Why replay: Each 90-second ride deals 3 of 24 ghosts across 9 floors under 1 of 12 house rules (floor 4 vanishes; up means down), making 24,288 combinations; chase perfect no-rattle streaks to unlock ruder ghosts.",
].join("\n") + "\n";

writeFileSync("/output/entry.txt", pitch, "utf8");
