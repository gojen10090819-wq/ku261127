import {
  MBTI_PERSONAS,
  PHYSICAL_LEVEL_META,
  QUIZ_QUESTIONS,
  SCHEDULE_META,
  WORK_STYLE_META,
} from '../data/seniorQuizData';
import {
  AssessmentResult,
  AxisBalance,
  JobMatchResult,
  MatchFilterOverrides,
  MbtiCode,
  MbtiLetter,
  PhysicalLevel,
  SchedulePreference,
  SeniorJob,
  WorkStyleType,
} from '../types/seniorJob';

export function evaluateAssessment(
  answers: Record<number, string>
): AssessmentResult {
  const mbtiScores: Record<MbtiLetter, number> = {
    E: 0,
    I: 0,
    S: 0,
    N: 0,
    F: 0,
    T: 0,
    J: 0,
    P: 0,
  };

  const workStyleRaw: Record<WorkStyleType, number> = {
    interpersonal: 0,
    technical: 0,
    clerical: 0,
  };

  const physicalVotes: number[] = [];
  const scheduleVotes: Record<SchedulePreference, number> = {
    short: 0,
    half: 0,
    flexible: 0,
  };

  let answeredCount = 0;

  for (const q of QUIZ_QUESTIONS) {
    const selectedOptionId = answers[q.id];
    if (!selectedOptionId) continue;

    const option = q.options.find((o) => o.id === selectedOptionId);
    if (!option) continue;

    answeredCount += 1;

    (Object.entries(option.mbtiWeights) as [MbtiLetter, number][]).forEach(
      ([letter, weight]) => {
        mbtiScores[letter] += weight;
      }
    );

    (
      Object.entries(option.workStyleWeights) as [WorkStyleType, number][]
    ).forEach(([style, weight]) => {
      workStyleRaw[style] += weight;
    });

    physicalVotes.push(option.physicalLevel);

    if (option.schedulePreference) {
      scheduleVotes[option.schedulePreference] += 1;
    }
  }

  const axisPairs: Array<{
    left: MbtiLetter;
    right: MbtiLetter;
    leftLabel: string;
    rightLabel: string;
    tieBreaker: MbtiLetter;
  }> = [
    {
      left: 'E',
      right: 'I',
      leftLabel: '소통형 (E)',
      rightLabel: '집중형 (I)',
      tieBreaker: 'E',
    },
    {
      left: 'S',
      right: 'N',
      leftLabel: '실무형 (S)',
      rightLabel: '기획형 (N)',
      tieBreaker: 'S',
    },
    {
      left: 'F',
      right: 'T',
      leftLabel: '공감형 (F)',
      rightLabel: '체계형 (T)',
      tieBreaker: 'F',
    },
    {
      left: 'J',
      right: 'P',
      leftLabel: '안정형 (J)',
      rightLabel: '유연형 (P)',
      tieBreaker: 'J',
    },
  ];

  const axes: AxisBalance[] = axisPairs.map((pair) => {
    const lScore = mbtiScores[pair.left];
    const rScore = mbtiScores[pair.right];
    const total = lScore + rScore;

    let leftPercent = 50;
    let rightPercent = 50;
    if (total > 0) {
      leftPercent = Math.round((lScore / total) * 100);
      rightPercent = 100 - leftPercent;
    }

    const winner =
      lScore === rScore
        ? pair.tieBreaker
        : lScore > rScore
          ? pair.left
          : pair.right;

    return {
      leftLetter: pair.left,
      rightLetter: pair.right,
      leftLabel: pair.leftLabel,
      rightLabel: pair.rightLabel,
      leftPercent,
      rightPercent,
      winner,
    };
  });

  const mbtiCode = axes.map((a) => a.winner).join('') as MbtiCode;
  const persona = MBTI_PERSONAS[mbtiCode];

  const totalStyle =
    workStyleRaw.interpersonal + workStyleRaw.technical + workStyleRaw.clerical;
  const workStyleScores: Record<WorkStyleType, number> =
    totalStyle > 0
      ? {
          interpersonal: Math.round(
            (workStyleRaw.interpersonal / totalStyle) * 100
          ),
          technical: Math.round((workStyleRaw.technical / totalStyle) * 100),
          clerical: Math.max(
            0,
            100 -
              Math.round((workStyleRaw.interpersonal / totalStyle) * 100) -
              Math.round((workStyleRaw.technical / totalStyle) * 100)
          ),
        }
      : { interpersonal: 34, technical: 33, clerical: 33 };

  const primaryWorkStyle = (
    Object.entries(workStyleRaw) as [WorkStyleType, number][]
  ).sort((a, b) => b[1] - a[1])[0][0];

  const avgPhysical =
    physicalVotes.length > 0
      ? physicalVotes.reduce((acc, v) => acc + v, 0) / physicalVotes.length
      : 2;

  const physicalLevel: PhysicalLevel =
    avgPhysical < 1.65 ? 1 : avgPhysical > 2.35 ? 3 : 2;

  const schedulePreference: SchedulePreference = (
    Object.entries(scheduleVotes) as [SchedulePreference, number][]
  ).sort((a, b) => b[1] - a[1])[0][0];

  return {
    mbtiCode,
    persona,
    axes,
    primaryWorkStyle,
    workStyleScores,
    physicalLevel,
    schedulePreference,
    answeredCount,
  };
}

export function matchSeniorJobs(
  result: AssessmentResult,
  jobs: SeniorJob[],
  overrides: MatchFilterOverrides = {}
): JobMatchResult[] {
  const effectivePhysical =
    overrides.physicalLevel && overrides.physicalLevel !== 'auto'
      ? overrides.physicalLevel
      : result.physicalLevel;

  const effectiveSchedule =
    overrides.schedulePreference && overrides.schedulePreference !== 'auto'
      ? overrides.schedulePreference
      : result.schedulePreference;

  const filteredJobs =
    overrides.programCategory && overrides.programCategory !== 'all'
      ? jobs.filter((j) => j.programCategory === overrides.programCategory)
      : jobs;

  const userLetters = result.mbtiCode.split('') as MbtiLetter[];

  const scored = filteredJobs.map((job) => {
    // 1. Work Style Match (40 pts): weighted overlap with user's style percentages
    const userInter = result.workStyleScores.interpersonal / 100;
    const userTech = result.workStyleScores.technical / 100;
    const userCler = result.workStyleScores.clerical / 100;

    const jobTotal =
      job.workStyleVector.interpersonal +
      job.workStyleVector.technical +
      job.workStyleVector.clerical;
    const jobInter = job.workStyleVector.interpersonal / jobTotal;
    const jobTech = job.workStyleVector.technical / jobTotal;
    const jobCler = job.workStyleVector.clerical / jobTotal;

    const dot = userInter * jobInter + userTech * jobTech + userCler * jobCler;
    const userNorm = Math.sqrt(
      userInter * userInter + userTech * userTech + userCler * userCler
    );
    const jobNorm = Math.sqrt(
      jobInter * jobInter + jobTech * jobTech + jobCler * jobCler
    );
    const cosineSim = userNorm > 0 && jobNorm > 0 ? dot / (userNorm * jobNorm) : 0.5;
    const primaryBonus = job.primaryWorkStyle === result.primaryWorkStyle ? 0.12 : 0;
    const workStyleScore = Math.min(40, Math.round((cosineSim * 0.88 + primaryBonus) * 40));

    // 2. MBTI Trait Alignment (25 pts)
    const matchedTraits = job.idealMbtiTraits.filter((trait) =>
      userLetters.includes(trait)
    ).length;
    const mbtiRatio = matchedTraits / Math.max(1, job.idealMbtiTraits.length);
    const mbtiScore = Math.round(mbtiRatio * 25);

    // 3. Physical Activity Compatibility (20 pts)
    const physDiff = Math.abs(effectivePhysical - job.recommendedPhysicalLevel);
    const physicalScore = physDiff === 0 ? 20 : physDiff === 1 ? 12 : 3;

    // 4. Work Schedule Preference (15 pts)
    let scheduleScore = 6;
    if (effectiveSchedule === job.scheduleType) {
      scheduleScore = 15;
    } else if (
      (effectiveSchedule === 'short' && job.scheduleType === 'half') ||
      (effectiveSchedule === 'half' && job.scheduleType === 'short') ||
      (effectiveSchedule === 'half' && job.scheduleType === 'flexible')
    ) {
      scheduleScore = 10;
    }

    const totalScore = Math.min(
      99,
      workStyleScore + mbtiScore + physicalScore + scheduleScore
    );

    // Personalized recommendation reasons
    const personalizedReasons: string[] = [];

    if (job.primaryWorkStyle === result.primaryWorkStyle) {
      personalizedReasons.push(
        `어르신의 핵심 강점인 '${WORK_STYLE_META[result.primaryWorkStyle].label}' 성향이 업무 중심과 잘 맞습니다.`
      );
    } else {
      personalizedReasons.push(
        `${WORK_STYLE_META[job.primaryWorkStyle].label} 요소와 보유하신 강점이 조화롭게 어우러집니다.`
      );
    }

    if (physDiff === 0) {
      personalizedReasons.push(
        `희망하신 '${PHYSICAL_LEVEL_META[effectivePhysical].shortLabel}' 체력 조건에 부담 없이 일치합니다.`
      );
    } else if (job.recommendedPhysicalLevel < effectivePhysical) {
      personalizedReasons.push(
        `선택하신 활동 수준보다 신체 부담이 적어 더욱 안정적으로 오래 일하실 수 있습니다.`
      );
    }

    if (effectiveSchedule === job.scheduleType) {
      personalizedReasons.push(
        `선호하시는 '${SCHEDULE_META[effectiveSchedule].shortLabel}' 근무 리듬(${job.programCategory})에 해당합니다.`
      );
    }

    return {
      job,
      totalScore,
      breakdown: {
        workStyleScore,
        mbtiScore,
        physicalScore,
        scheduleScore,
      },
      personalizedReasons,
    };
  });

  return scored.sort((a, b) => b.totalScore - a.totalScore);
}
