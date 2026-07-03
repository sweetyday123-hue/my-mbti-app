import { AnswerRecord, MbtiType } from "@/types/mbti";

function pick(tally: Record<string, number>, a: string, b: string, tieBreak: string) {
  const av = tally[a] ?? 0;
  const bv = tally[b] ?? 0;
  if (av === bv) return tieBreak;
  return av > bv ? a : b;
}

/**
 * 동점일 경우 I, N, T, P를 우선순위로 둔다. (기획 명세서 4장 알고리즘 가이드)
 */
export function calculateMbti(answers: AnswerRecord[]): MbtiType {
  const tally: Record<string, number> = {};
  for (const answer of answers) {
    tally[answer.letter] = (tally[answer.letter] ?? 0) + 1;
  }

  const ei = pick(tally, "E", "I", "I");
  const sn = pick(tally, "S", "N", "N");
  const tf = pick(tally, "T", "F", "T");
  const jp = pick(tally, "J", "P", "P");

  return `${ei}${sn}${tf}${jp}` as MbtiType;
}
