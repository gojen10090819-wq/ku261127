import React, { useMemo, useState } from 'react';
import {
  Check,
  Copy,
  Printer,
  RotateCcw,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import {
  PHYSICAL_LEVEL_META,
  SCHEDULE_META,
  SENIOR_JOBS,
  WORK_STYLE_META,
} from '../data/seniorQuizData';
import {
  AssessmentResult,
  PhysicalLevel,
  SchedulePreference,
  SeniorProgramCategory,
  WorkStyleType,
} from '../types/seniorJob';
import { matchSeniorJobs } from '../utils/matchingAlgorithm';
import {
  JobPhotoCard,
  PersonaSceneIllustration,
} from './SceneIllustration';

interface ResultViewProps {
  result: AssessmentResult;
  largeText: boolean;
  onRetake: () => void;
  onOpenGuide: () => void;
}

export const ResultView: React.FC<ResultViewProps> = ({
  result,
  largeText,
  onRetake,
  onOpenGuide,
}) => {
  const [physicalOverride, setPhysicalOverride] = useState<
    PhysicalLevel | 'auto'
  >('auto');
  const [scheduleOverride, setScheduleOverride] = useState<
    SchedulePreference | 'auto'
  >('auto');
  const [programFilter, setProgramFilter] = useState<
    SeniorProgramCategory | 'all'
  >('all');
  const [expandedJobId, setExpandedJobId] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const matchedJobs = useMemo(
    () =>
      matchSeniorJobs(result, SENIOR_JOBS, {
        physicalLevel: physicalOverride,
        schedulePreference: scheduleOverride,
        programCategory: programFilter,
      }),
    [result, physicalOverride, scheduleOverride, programFilter]
  );

  const topJobs = matchedJobs.slice(0, 6);

  const handleCopySummary = async () => {
    const topTitles = topJobs
      .slice(0, 3)
      .map((m, idx) => `${idx + 1}. ${m.job.title} (${m.totalScore}% 적합)`)
      .join('\n');

    const text = `[천안시시니어클럽 노인일자리 성향검사 결과]
- 나의 성향 유형: ${result.mbtiCode} · ${result.persona.nickname}
- 핵심 업무 성격: ${WORK_STYLE_META[result.primaryWorkStyle].label}
- 권장 활동 수준: ${PHYSICAL_LEVEL_META[result.physicalLevel].label}
- 희망 근무 리듬: ${SCHEDULE_META[result.schedulePreference].label}

[천안시시니어클럽 추천 일자리 Top 3]
${topTitles}

방문 신청·상담: 천안시시니어클럽 (충남 천안시 동남구 천안천공원3길 27-20, 어르신일자리복지센터 2층 / ☎ 041-415-2000)`;

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const workStyleEntries: Array<{ key: WorkStyleType; label: string; score: number }> =
    [
      {
        key: 'interpersonal',
        label: WORK_STYLE_META.interpersonal.label,
        score: result.workStyleScores.interpersonal,
      },
      {
        key: 'technical',
        label: WORK_STYLE_META.technical.label,
        score: result.workStyleScores.technical,
      },
      {
        key: 'clerical',
        label: WORK_STYLE_META.clerical.label,
        score: result.workStyleScores.clerical,
      },
    ];

  const programs: Array<SeniorProgramCategory | 'all'> = [
    'all',
    '공익활동사업',
    '노인역량활용사업',
    '공동체사업단',
    '취업알선형',
  ];

  return (
    <section
      aria-label="성향 검사 결과 및 맞춤 노인일자리 추천"
      className="mx-auto max-w-6xl px-4 sm:px-6 py-8 sm:py-12 space-y-12"
    >
      {/* Top Persona Summary Card */}
      <div className="bg-white rounded-2xl border border-[#E2E6EE] p-6 sm:p-10 shadow-xs">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-sm text-[#525B6C] mb-3">
                <span className="font-mono-num font-semibold text-[#0F6B5D]">
                  {result.mbtiCode}
                </span>
                <span aria-hidden="true">·</span>
                <span>{WORK_STYLE_META[result.primaryWorkStyle].label}</span>
                <span aria-hidden="true">·</span>
                <span>{PHYSICAL_LEVEL_META[result.physicalLevel].shortLabel}</span>
              </div>

              <h1
                className={`font-display font-bold text-[#141821] leading-tight text-balance ${
                  largeText ? 'text-3xl sm:text-4xl' : 'text-2xl sm:text-4xl'
                }`}
              >
                {result.persona.nickname}
              </h1>

              <p
                className={`mt-4 text-[#343C4A] leading-relaxed ${
                  largeText ? 'text-lg' : 'text-base sm:text-lg'
                }`}
              >
                {result.persona.summary}
              </p>
            </div>

            <div className="pt-5 border-t border-[#ECEFF4] grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <h3 className="text-sm font-semibold text-[#141821] mb-2">
                  잘 어울리는 근무 환경
                </h3>
                <p className="text-sm text-[#4B5565] leading-relaxed">
                  {result.persona.idealEnvironment}
                </p>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-[#141821] mb-2">
                  일자리 선택 시 참고 팁
                </h3>
                <p className="text-sm text-[#4B5565] leading-relaxed">
                  {result.persona.cautionTip}
                </p>
              </div>
            </div>

            {/* Utility Action Buttons */}
            <div className="no-print flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={handleCopySummary}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0F6B5D] text-white text-sm font-semibold hover:bg-[#0B554A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                {copied ? '결과 요약이 복사되었습니다' : '가족에게 결과 복사하기'}
              </button>

              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#D4DCE8] bg-white text-[#141821] text-sm font-medium hover:bg-[#F4F6F9] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Printer className="w-4 h-4" />
                화면 인쇄하기
              </button>

              <button
                type="button"
                onClick={onRetake}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#D4DCE8] bg-white text-[#4B5565] text-sm font-medium hover:bg-[#F4F6F9] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                다시 검사하기
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between gap-4">
            <PersonaSceneIllustration
              theme={result.persona.sceneTheme}
              code={result.mbtiCode}
            />

            <div className="rounded-xl bg-[#F7F9FB] border border-[#E6EAF0] p-5">
              <h3 className="text-sm font-semibold text-[#141821] mb-3">
                어르신의 핵심 강점 3가지
              </h3>
              <ul className="space-y-2 text-sm text-[#343C4A]">
                {result.persona.strengths.map((s, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="font-mono-num text-xs font-semibold text-[#0F6B5D] mt-0.5">
                      0{idx + 1}.
                    </span>
                    <span className="leading-relaxed">{s}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* 4-Axis MBTI & 3 Work Style Analysis */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* MBTI 4 Axes */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-[#E2E6EE] p-6 sm:p-8">
          <div className="flex items-baseline justify-between mb-6">
            <h2 className="font-display text-xl font-bold text-[#141821]">
              4가지 시니어 직무 성향 축 분석
            </h2>
            <span className="font-mono-num text-xs text-[#525B6C]">
              MBTI · {result.mbtiCode}
            </span>
          </div>

          <div className="space-y-5">
            {result.axes.map((axis) => {
              const leftWins = axis.winner === axis.leftLetter;
              return (
                <div key={axis.leftLetter + axis.rightLetter}>
                  <div className="flex items-center justify-between text-sm mb-1.5">
                    <span
                      className={
                        leftWins
                          ? 'font-semibold text-[#0F6B5D]'
                          : 'text-[#525B6C]'
                      }
                    >
                      {axis.leftLabel}{' '}
                      <span className="font-mono-num">{axis.leftPercent}%</span>
                    </span>
                    <span
                      className={
                        !leftWins
                          ? 'font-semibold text-[#0F6B5D]'
                          : 'text-[#525B6C]'
                      }
                    >
                      <span className="font-mono-num">{axis.rightPercent}%</span>{' '}
                      {axis.rightLabel}
                    </span>
                  </div>
                  <div className="h-2.5 w-full rounded-full bg-[#ECEFF4] overflow-hidden flex">
                    <div
                      className={`h-full ${
                        leftWins ? 'bg-[#0F6B5D]' : 'bg-[#CBD5E1]'
                      }`}
                      style={{ width: `${axis.leftPercent}%` }}
                    />
                    <div
                      className={`h-full ${
                        !leftWins ? 'bg-[#0F6B5D]' : 'bg-[#CBD5E1]'
                      }`}
                      style={{ width: `${axis.rightPercent}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 3 Work Style Breakdown + Physical/Schedule summary */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-[#E2E6EE] p-6 sm:p-8 flex flex-col justify-between space-y-6">
          <div>
            <h2 className="font-display text-xl font-bold text-[#141821] mb-1">
              업무 성격 비중
            </h2>
            <p className="text-sm text-[#525B6C] mb-5">
              대인관계형 · 기술·현장형 · 사무·기획형 비율입니다.
            </p>

            <div className="space-y-4">
              {workStyleEntries.map((item) => {
                const isTop = item.key === result.primaryWorkStyle;
                return (
                  <div key={item.key}>
                    <div className="flex items-center justify-between text-sm mb-1">
                      <span
                        className={
                          isTop
                            ? 'font-semibold text-[#141821]'
                            : 'text-[#525B6C]'
                        }
                      >
                        {item.label}
                        {isTop ? ' (주 성향)' : ''}
                      </span>
                      <span className="font-mono-num font-semibold text-[#141821]">
                        {item.score}%
                      </span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-[#ECEFF4] overflow-hidden">
                      <div
                        className={`h-full rounded-full ${
                          isTop ? 'bg-[#0F6B5D]' : 'bg-[#94A3B8]'
                        }`}
                        style={{ width: `${item.score}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="pt-5 border-t border-[#ECEFF4] space-y-2.5 text-sm">
            <div className="flex justify-between gap-4">
              <span className="text-[#525B6C]">진단 체력 적합도</span>
              <span className="font-semibold text-[#141821] text-right">
                {PHYSICAL_LEVEL_META[result.physicalLevel].shortLabel}
              </span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-[#525B6C]">선호 근무 리듬</span>
              <span className="font-semibold text-[#141821] text-right">
                {SCHEDULE_META[result.schedulePreference].shortLabel}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Matched Senior Jobs Section */}
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-bold text-[#141821]">
              어르신께 추천하는 천안시시니어클럽 일자리
            </h2>
            <p className="text-sm sm:text-base text-[#525B6C] mt-1">
              천안시시니어클럽 운영 사업단을 대상으로 업무 성격(40%), MBTI(25%), 체력(20%), 근무시간(15%)을 종합 분석했습니다.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenGuide}
            className="text-sm font-medium text-[#0F6B5D] hover:underline underline-offset-4 whitespace-nowrap shrink-0 self-start md:self-auto cursor-pointer"
          >
            매칭 기준 및 신청 방법 자세히 보기
          </button>
        </div>

        {/* Interactive Refinement Toolbar */}
        <div className="no-print bg-white rounded-xl border border-[#E2E6EE] p-4 sm:p-5 space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-[#525B6C] mr-2">
              사업 유형별 보기
            </span>
            {programs.map((prog) => (
              <button
                key={prog}
                type="button"
                onClick={() => setProgramFilter(prog)}
                className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  programFilter === prog
                    ? 'bg-[#0F6B5D] text-white'
                    : 'bg-[#F4F6F9] text-[#475569] hover:bg-[#E7ECF2]'
                }`}
              >
                {prog === 'all' ? '전체 추천' : prog}
              </button>
            ))}
          </div>

          <div className="pt-3 border-t border-[#ECEFF4] flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
            <label className="flex items-center gap-2 text-[#475569]">
              <span className="font-medium">신체 부담 조절</span>
              <select
                value={physicalOverride}
                onChange={(e) => {
                  const v = e.target.value;
                  setPhysicalOverride(
                    v === 'auto' ? 'auto' : (Number(v) as PhysicalLevel)
                  );
                }}
                className="rounded-lg border border-[#D4DCE8] bg-white px-3 py-1.5 text-sm text-[#141821]"
              >
                <option value="auto">
                  검사 결과 기준 ({PHYSICAL_LEVEL_META[result.physicalLevel].shortLabel})
                </option>
                <option value="1">실내·좌식 중심 (부담 최소)</option>
                <option value="2">균형·실내외 이동형</option>
                <option value="3">활발한 야외·현장형</option>
              </select>
            </label>

            <label className="flex items-center gap-2 text-[#475569]">
              <span className="font-medium">근무 시간 조절</span>
              <select
                value={scheduleOverride}
                onChange={(e) =>
                  setScheduleOverride(
                    e.target.value as SchedulePreference | 'auto'
                  )
                }
                className="rounded-lg border border-[#D4DCE8] bg-white px-3 py-1.5 text-sm text-[#141821]"
              >
                <option value="auto">
                  검사 결과 기준 ({SCHEDULE_META[result.schedulePreference].shortLabel})
                </option>
                <option value="short">단시간 소일거리 (월 30시간)</option>
                <option value="half">반일 역량활용 (월 60시간)</option>
                <option value="flexible">탄력·전일 소득형 (주 4~5일)</option>
              </select>
            </label>
          </div>
        </div>

        {/* Top Matched Job Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {topJobs.map((match, idx) => {
            const { job, totalScore, breakdown, personalizedReasons } = match;
            const isExpanded = expandedJobId === job.id;

            return (
              <article
                key={job.id}
                className="bg-white rounded-2xl border border-[#E2E6EE] p-6 flex flex-col justify-between transition-colors hover:border-[#C2CCDC]"
              >
                <div>
                  <JobPhotoCard jobId={job.id} title={job.title} />

                  {/* Quiet unboxed metadata line */}
                  <div className="flex items-center justify-between gap-3 text-xs text-[#525B6C] mb-2.5">
                    <div className="flex items-center gap-2">
                      <span className="font-mono-num font-semibold text-[#0F6B5D]">
                        추천 {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{job.programCategory}</span>
                      <span aria-hidden="true">·</span>
                      <span>{WORK_STYLE_META[job.primaryWorkStyle].label}</span>
                    </div>
                    <span className="font-mono-num text-sm font-bold text-[#0F6B5D]">
                      적합도 {totalScore}%
                    </span>
                  </div>

                  <h3
                    className={`font-bold text-[#141821] leading-snug ${
                      largeText ? 'text-xl' : 'text-lg sm:text-xl'
                    }`}
                  >
                    {job.title}
                  </h3>

                  <p
                    className={`mt-2.5 text-[#475569] leading-relaxed ${
                      largeText ? 'text-base' : 'text-sm sm:text-base'
                    }`}
                  >
                    {job.description}
                  </p>

                  {/* Key Info Grid */}
                  <dl className="mt-4 pt-4 border-t border-[#ECEFF4] grid grid-cols-2 gap-3 text-sm">
                    <div>
                      <dt className="text-xs text-[#647084]">예상 보수·활동비</dt>
                      <dd className="font-semibold text-[#141821] mt-0.5">
                        {job.monthlyPay}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#647084]">근무 시간</dt>
                      <dd className="font-semibold text-[#141821] mt-0.5">
                        {job.monthlyHours}
                      </dd>
                    </div>
                  </dl>

                  {/* Personalized Recommendation Reasons */}
                  <div className="mt-4 rounded-xl bg-[#F6F8FA] p-4 space-y-1.5">
                    <div className="text-xs font-semibold text-[#0F6B5D]">
                      이 일자리를 추천드리는 이유
                    </div>
                    <p className="text-sm text-[#343C4A] leading-relaxed">
                      {job.whyRecommendedBase}
                    </p>
                    <ul className="pt-1 space-y-1 text-xs text-[#525B6C]">
                      {personalizedReasons.map((reason, rIdx) => (
                        <li key={rIdx}>• {reason}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Expandable Details */}
                <div className="mt-4 pt-3 border-t border-[#ECEFF4]">
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedJobId(isExpanded ? null : job.id)
                    }
                    className="w-full flex items-center justify-between text-sm font-medium text-[#141821] hover:text-[#0F6B5D] py-1 cursor-pointer"
                  >
                    <span>
                      {isExpanded
                        ? '주요 업무 및 신청 방법 접기'
                        : '주요 업무 및 신청 방법 자세히 보기'}
                    </span>
                    {isExpanded ? (
                      <ChevronUp className="w-4 h-4" />
                    ) : (
                      <ChevronDown className="w-4 h-4" />
                    )}
                  </button>

                  {isExpanded && (
                    <div className="mt-3 space-y-3 text-sm text-[#343C4A] pt-2">
                      <div>
                        <div className="text-xs font-semibold text-[#525B6C] mb-1">
                          주요 활동 내용
                        </div>
                        <ul className="space-y-1 text-sm">
                          {job.keyTasks.map((task, tIdx) => (
                            <li key={tIdx}>· {task}</li>
                          ))}
                        </ul>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs bg-[#FAFBFD] border border-[#E6EAF0] rounded-lg p-3">
                        <div>
                          <span className="text-[#647084] block">참여 연령 기준</span>
                          <span className="font-medium text-[#141821]">
                            {job.eligibilityAge}
                          </span>
                        </div>
                        <div>
                          <span className="text-[#647084] block">주요 근무 장소</span>
                          <span className="font-medium text-[#141821]">
                            {job.workplace}
                          </span>
                        </div>
                        <div className="sm:col-span-2">
                          <span className="text-[#647084] block">신청 안내</span>
                          <span className="font-medium text-[#0F6B5D]">
                            {job.howToApply}
                          </span>
                        </div>
                      </div>

                      <div className="text-xs text-[#647084] font-mono-num">
                        점수 구성: 업무성격 {breakdown.workStyleScore}/40 · 성향일치{' '}
                        {breakdown.mbtiScore}/25 · 체력 {breakdown.physicalScore}/20 ·
                        시간 {breakdown.scheduleScore}/15
                      </div>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
