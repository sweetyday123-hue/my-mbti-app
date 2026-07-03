export type Axis = "EI" | "SN" | "TF" | "JP";

export type MbtiType =
  | "INTJ"
  | "INTP"
  | "ENTJ"
  | "ENTP"
  | "INFJ"
  | "INFP"
  | "ENFJ"
  | "ENFP"
  | "ISTJ"
  | "ISFJ"
  | "ESTJ"
  | "ESFJ"
  | "ISTP"
  | "ISFP"
  | "ESTP"
  | "ESFP";

export interface QuestionOption {
  letter: string;
  text: string;
}

export interface Question {
  id: number;
  axis: Axis;
  question: string;
  options: [QuestionOption, QuestionOption];
}

export interface AnswerRecord {
  questionId: number;
  axis: Axis;
  letter: string;
}

export interface MatchInfo {
  type: MbtiType;
  reason: string;
}

export interface Persona {
  type: MbtiType;
  title: string;
  tagline: string;
  traits: [string, string, string];
  bestMatch: MatchInfo;
  worstMatch: MatchInfo;
}
