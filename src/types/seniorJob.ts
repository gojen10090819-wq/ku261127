export type MbtiLetter = 'E' | 'I' | 'S' | 'N' | 'F' | 'T' | 'J' | 'P';

export type MbtiCode =
  | 'ESFJ'
  | 'ESFP'
  | 'ESTJ'
  | 'ESTP'
  | 'ENFJ'
  | 'ENFP'
  | 'ENTJ'
  | 'ENTP'
  | 'ISFJ'
  | 'ISFP'
  | 'ISTJ'
  | 'ISTP'
  | 'INFJ'
  | 'INFP'
  | 'INTJ'
  | 'INTP';

export type WorkStyleType = 'interpersonal' | 'technical' | 'clerical';

export type PhysicalLevel = 1 | 2 | 3;

export type SchedulePreference = 'short' | 'half' | 'flexible';

export type SeniorProgramCategory =
  | '공익활동사업'
  | '노인역량활용사업'
  | '공동체사업단'
  | '취업알선형';

export type QuestionDomain =
  | '신체 활동 수준'
  | '선호 업무 성격'
  | '근로 시간 선호도'
  | '종합 근무 성향';

export interface QuizOption {
  id: string;
  label: string;
  subLabel: string;
  mbtiWeights: Partial<Record<MbtiLetter, number>>;
  workStyleWeights: Partial<Record<WorkStyleType, number>>;
  physicalLevel: PhysicalLevel;
  schedulePreference?: SchedulePreference;
  logicSummary: string;
}

export interface QuizQuestion {
  id: number;
  domain: QuestionDomain;
  title: string;
  prompt: string;
  options: QuizOption[];
}

export interface MbtiPersona {
  code: MbtiCode;
  nickname: string;
  primaryWorkStyle: WorkStyleType;
  summary: string;
  strengths: string[];
  idealEnvironment: string;
  cautionTip: string;
  sceneTheme: 'community' | 'craft' | 'culture' | 'desk';
}

export interface SeniorJob {
  id: string;
  title: string;
  programCategory: SeniorProgramCategory;
  primaryWorkStyle: WorkStyleType;
  workStyleVector: Record<WorkStyleType, number>;
  idealMbtiTraits: MbtiLetter[];
  recommendedPhysicalLevel: PhysicalLevel;
  scheduleType: SchedulePreference;
  monthlyHours: string;
  monthlyPay: string;
  eligibilityAge: string;
  workplace: string;
  description: string;
  keyTasks: string[];
  whyRecommendedBase: string;
  howToApply: string;
}

export interface AxisBalance {
  leftLetter: MbtiLetter;
  rightLetter: MbtiLetter;
  leftLabel: string;
  rightLabel: string;
  leftPercent: number;
  rightPercent: number;
  winner: MbtiLetter;
}

export interface AssessmentResult {
  mbtiCode: MbtiCode;
  persona: MbtiPersona;
  axes: AxisBalance[];
  primaryWorkStyle: WorkStyleType;
  workStyleScores: Record<WorkStyleType, number>;
  physicalLevel: PhysicalLevel;
  schedulePreference: SchedulePreference;
  answeredCount: number;
}

export interface MatchFilterOverrides {
  physicalLevel?: PhysicalLevel | 'auto';
  schedulePreference?: SchedulePreference | 'auto';
  programCategory?: SeniorProgramCategory | 'all';
}

export interface JobMatchResult {
  job: SeniorJob;
  totalScore: number;
  breakdown: {
    workStyleScore: number;
    mbtiScore: number;
    physicalScore: number;
    scheduleScore: number;
  };
  personalizedReasons: string[];
}
