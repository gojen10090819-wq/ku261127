import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Compass,
  MapPin,
  RotateCcw,
  SlidersHorizontal,
  Sparkles,
  UserCheck,
  Wallet,
  X,
} from 'lucide-react';
import { MBTI_PERSONAS, SENIOR_JOBS } from '../data/seniorQuizData';
import {
  MbtiCode,
  PhysicalLevel,
  SchedulePreference,
  SeniorJob,
  WorkStyleType,
} from '../types/seniorJob';
import { JobPhotoCard } from './SceneIllustration';

interface HomeInteractiveExplorerProps {
  largeText: boolean;
  selectedStep: number | null;
  onSelectStep: (step: number | null) => void;
  onStartQuiz: () => void;
  onBrowseAllJobs: () => void;
}

const PHYSICAL_OPTIONS: {
  value: PhysicalLevel;
  label: string;
  desc: string;
}[] = [
  { value: 1, label: '실내·가벼운 활동', desc: '앉아서 안내·정리 중심' },
  { value: 2, label: '균형·적당한 이동', desc: '서서 일하거나 가벼운 보행' },
  { value: 3, label: '활발한 야외·현장', desc: '걷기·현장 점검·조리 등' },
];

const WORK_STYLE_OPTIONS: {
  value: WorkStyleType;
  label: string;
  desc: string;
}[] = [
  { value: 'interpersonal', label: '대인관계형', desc: '사람 응대·돌봄·안내' },
  { value: 'technical', label: '기술·현장형', desc: '손작업·재배·조리·안전' },
  { value: 'clerical', label: '사무·기획형', desc: '문서·도서관·금융 지원' },
];

const SCHEDULE_OPTIONS: {
  value: SchedulePreference;
  label: string;
  desc: string;
}[] = [
  { value: 'short', label: '월 30시간 (공익활동)', desc: '주 2~3회 · 하루 3시간 이내' },
  { value: 'half', label: '월 60시간 (역량활용)', desc: '주 15시간 · 전문 서비스형' },
  { value: 'flexible', label: '주 3~5일 (공동체·취업)', desc: '시급·수익 연동형 근무' },
];

export const HomeInteractiveExplorer: React.FC<HomeInteractiveExplorerProps> = ({
  largeText,
  selectedStep,
  onSelectStep,
  onStartQuiz,
  onBrowseAllJobs,
}) => {
  const [mode, setMode] = useState<'simulator' | 'mbti'>('simulator');
  const [physical, setPhysical] = useState<PhysicalLevel>(2);
  const [workStyle, setWorkStyle] = useState<WorkStyleType>('interpersonal');
  const [schedule, setSchedule] = useState<SchedulePreference>('half');

  // 4-axis interactive MBTI explorer state
  const [ei, setEi] = useState<'E' | 'I'>('E');
  const [sn, setSn] = useState<'S' | 'N'>('S');
  const [ft, setFt] = useState<'F' | 'T'>('F');
  const [jp, setJp] = useState<'J' | 'P'>('J');

  const [detailJob, setDetailJob] = useState<SeniorJob | null>(null);

  // Sync summary card selection (01~04) with active explorer mode
  useEffect(() => {
    if (selectedStep === 4) {
      setMode('mbti');
    } else if (selectedStep === 1 || selectedStep === 2 || selectedStep === 3) {
      setMode('simulator');
    }
  }, [selectedStep]);

  // Close detail modal on Escape
  useEffect(() => {
    if (!detailJob) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDetailJob(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [detailJob]);

  const simulatedMatches = useMemo(() => {
    return SENIOR_JOBS.map((job) => {
      // Work style score (0..45)
      const styleWeight = job.workStyleVector[workStyle];
      const maxVec = Math.max(
        job.workStyleVector.interpersonal,
        job.workStyleVector.technical,
        job.workStyleVector.clerical,
        1
      );
      const styleScore =
        (job.primaryWorkStyle === workStyle ? 15 : 0) + (styleWeight / maxVec) * 30;

      // Physical fit score (0..30)
      const physDiff = Math.abs(job.recommendedPhysicalLevel - physical);
      const physicalScore = physDiff === 0 ? 30 : physDiff === 1 ? 18 : 6;

      // Schedule fit score (0..25)
      const scheduleScore =
        job.scheduleType === schedule
          ? 25
          : (job.scheduleType === 'half' && schedule === 'flexible') ||
              (job.scheduleType === 'flexible' && schedule === 'half')
            ? 14
            : 8;

      const totalScore = Math.min(
        99,
        Math.round(styleScore + physicalScore + scheduleScore)
      );

      return {
        job,
        score: totalScore,
      };
    })
      .sort((a, b) => b.score - a.score)
      .slice(0, 3);
  }, [physical, workStyle, schedule]);

  const activeMbtiCode = `${ei}${sn}${ft}${jp}` as MbtiCode;
  const activePersona = MBTI_PERSONAS[activeMbtiCode];

  const personaMatchedJobs = useMemo(() => {
    return SENIOR_JOBS.map((job) => {
      let score = job.primaryWorkStyle === activePersona.primaryWorkStyle ? 30 : 10;
      activeMbtiCode.split('').forEach((trait) => {
        if (job.idealMbtiTraits.includes(trait as 'E' | 'I' | 'S' | 'N' | 'F' | 'T' | 'J' | 'P')) {
          score += 17;
        }
      });
      return { job, score: Math.min(98, score) };
    })
      .sort((a, b) => b.score - a.score)
      .slice(0, 2);
  }, [activeMbtiCode, activePersona]);

  const handleResetSimulator = () => {
    setPhysical(2);
    setWorkStyle('interpersonal');
    setSchedule('half');
    onSelectStep(null);
  };

  return (
    <section
      id="home-interactive-explorer"
      aria-label="실시간 일자리 · 성향 미리보기"
      className="bg-white rounded-2xl border border-[#E2E6EE] p-5 sm:p-8 space-y-6"
    >
      {/* Top Bar: Title + Mode Switcher */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-[#ECEFF4]">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F6B5D]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>정식 검사 전 가볍게 눌러보는 실시간 체험</span>
          </div>
          <h2
            className={`font-display font-bold text-[#141821] ${
              largeText ? 'text-xl sm:text-2xl' : 'text-lg sm:text-2xl'
            }`}
          >
            내 조건과 성향으로 일자리 미리 맞춰보기
          </h2>
        </div>

        <div
          role="tablist"
          aria-label="체험 모드 선택"
          className="inline-flex rounded-xl bg-[#F1F4F8] p-1 self-start lg:self-auto"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'simulator'}
            onClick={() => {
              setMode('simulator');
              if (selectedStep === 4) onSelectStep(null);
            }}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
              mode === 'simulator'
                ? 'bg-white text-[#0F6B5D] shadow-xs'
                : 'text-[#525B6C] hover:text-[#141821]'
            }`}
          >
            <SlidersHorizontal className="w-4 h-4" />
            조건별 일자리 찾기
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'mbti'}
            onClick={() => {
              setMode('mbti');
              onSelectStep(4);
            }}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
              mode === 'mbti'
                ? 'bg-white text-[#0F6B5D] shadow-xs'
                : 'text-[#525B6C] hover:text-[#141821]'
            }`}
          >
            <Compass className="w-4 h-4" />
            MBTI 4축 미리보기
          </button>
        </div>
      </div>

      {/* Mode 1: Interactive 3-Criteria Job Simulator */}
      {mode === 'simulator' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {/* Step 1: Physical */}
            <div
              className={`rounded-xl border p-4 transition-colors ${
                selectedStep === 1
                  ? 'border-[#0F6B5D] bg-[#F4FAF8]'
                  : 'border-[#E2E6EE] bg-[#FAFBFD]'
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold text-[#0F6B5D] font-mono-num">
                  01 · 신체 활동 수준
                </span>
                <UserCheck className="w-4 h-4 text-[#0F6B5D]" />
              </div>
              <div className="space-y-2">
                {PHYSICAL_OPTIONS.map((opt) => {
                  const active = physical === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => {
                        setPhysical(opt.value);
                        onSelectStep(1);
                      }}
                      aria-pressed={active}
                      className={`w-full text-left px-3.5 py-2.5 rounded-lg border transition-colors cursor-pointer ${
                        active
                          ? 'border-[#0F6B5D] bg-white text-[#141821] shadow-xs'
                          : 'border-transparent bg-white/70 text-[#475569] hover:border-[#CFD7E3]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`font-semibold ${
                            largeText ? 'text-base' : 'text-sm'
                          }`}
                        >
                          {opt.label}
                        </span>
                        {active && (
                          <CheckCircle2 className="w-4 h-4 text-[#0F6B5D] shrink-0" />
                        )}
                      </div>
                      <div className="text-xs text-[#647084] mt-0.5">{opt.desc}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Work Style */}
            <div
              className={`rounded-xl border p-4 transition-colors ${
                selectedStep === 2
                  ? 'border-[#0F6B5D] bg-[#F4FAF8]'
                  : 'border-[#E2E6EE] bg-[#FAFBFD]'
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold text-[#0F6B5D] font-mono-num">
                  02 · 선호 업무 성격
                </span>
                <Compass className="w-4 h-4 text-[#0F6B5D]" />
              </div>
              <div className="space-y-2">
                {WORK_STYLE_OPTIONS.map((opt) => {
                  const active = workStyle === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => {
                        setWorkStyle(opt.value);
                        onSelectStep(2);
                      }}
                      aria-pressed={active}
                      className={`w-full text-left px-3.5 py-2.5 rounded-lg border transition-colors cursor-pointer ${
                        active
                          ? 'border-[#0F6B5D] bg-white text-[#141821] shadow-xs'
                          : 'border-transparent bg-white/70 text-[#475569] hover:border-[#CFD7E3]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`font-semibold ${
                            largeText ? 'text-base' : 'text-sm'
                          }`}
                        >
                          {opt.label}
                        </span>
                        {active && (
                          <CheckCircle2 className="w-4 h-4 text-[#0F6B5D] shrink-0" />
                        )}
                      </div>
                      <div className="text-xs text-[#647084] mt-0.5">{opt.desc}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Schedule */}
            <div
              className={`rounded-xl border p-4 transition-colors ${
                selectedStep === 3
                  ? 'border-[#0F6B5D] bg-[#F4FAF8]'
                  : 'border-[#E2E6EE] bg-[#FAFBFD]'
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold text-[#0F6B5D] font-mono-num">
                  03 · 희망 근무 시간
                </span>
                <Clock className="w-4 h-4 text-[#0F6B5D]" />
              </div>
              <div className="space-y-2">
                {SCHEDULE_OPTIONS.map((opt) => {
                  const active = schedule === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => {
                        setSchedule(opt.value);
                        onSelectStep(3);
                      }}
                      aria-pressed={active}
                      className={`w-full text-left px-3.5 py-2.5 rounded-lg border transition-colors cursor-pointer ${
                        active
                          ? 'border-[#0F6B5D] bg-white text-[#141821] shadow-xs'
                          : 'border-transparent bg-white/70 text-[#475569] hover:border-[#CFD7E3]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`font-semibold ${
                            largeText ? 'text-base' : 'text-sm'
                          }`}
                        >
                          {opt.label}
                        </span>
                        {active && (
                          <CheckCircle2 className="w-4 h-4 text-[#0F6B5D] shrink-0" />
                        )}
                      </div>
                      <div className="text-xs text-[#647084] mt-0.5">{opt.desc}</div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Live Ranked Top 3 Output */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="text-sm font-semibold text-[#141821]">
                선택하신 조건에 가장 잘 맞는 천안시시니어클럽 일자리 TOP 3
                <span className="ml-2 text-xs font-normal text-[#525B6C]">
                  (카드를 누르면 상세 안내를 바로 확인합니다)
                </span>
              </div>
              <button
                type="button"
                onClick={handleResetSimulator}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#525B6C] hover:text-[#141821] cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                조건 초기화
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {simulatedMatches.map(({ job, score }, idx) => (
                <article
                  key={job.id}
                  onClick={() => setDetailJob(job)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setDetailJob(job);
                    }
                  }}
                  className="group rounded-xl border border-[#E2E6EE] bg-white p-4 hover:border-[#0F6B5D] hover:shadow-sm transition-all cursor-pointer flex flex-col justify-between text-left"
                >
                  <div>
                    <JobPhotoCard jobId={job.id} title={job.title} />
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="text-xs font-semibold text-[#0F6B5D]">
                        {job.programCategory}
                      </span>
                      <span className="font-mono-num text-xs font-bold text-[#0F6B5D] bg-[#EEF6F3] px-2 py-0.5 rounded-md">
                        {idx + 1}순위 · 적합도 {score}%
                      </span>
                    </div>
                    <h3
                      className={`font-bold text-[#141821] group-hover:text-[#0F6B5D] transition-colors break-keep ${
                        largeText ? 'text-base' : 'text-sm sm:text-base'
                      }`}
                    >
                      {job.title}
                    </h3>
                    <p className="text-xs text-[#525B6C] mt-1.5 line-clamp-2 leading-relaxed">
                      {job.description}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#ECEFF4] flex items-center justify-between text-xs text-[#475569]">
                    <span className="font-medium text-[#141821]">{job.monthlyPay}</span>
                    <span className="inline-flex items-center gap-1 text-[#0F6B5D] font-semibold">
                      자세히 보기
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Mode 2: Interactive 4-Axis MBTI Live Preview */}
      {mode === 'mbti' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: 4 Toggle Switches */}
          <div className="lg:col-span-5 space-y-3">
            <p className="text-xs text-[#525B6C] leading-relaxed">
              네 가지 성향 스위치를 눌러보시면 나에게 가까운 시니어 직무 성향 유형과 추천 일자리가 즉시 바뀝니다.
            </p>

            {[
              {
                axis: '에너지 방향',
                left: { code: 'E' as const, label: 'E · 사람과 어울릴 때 활기참' },
                right: { code: 'I' as const, label: 'I · 조용히 집중할 때 편안함' },
                current: ei,
                onChange: (v: 'E' | 'I') => setEi(v),
              },
              {
                axis: '일하는 방식',
                left: { code: 'S' as const, label: 'S · 익숙한 실무·현장 중시' },
                right: { code: 'N' as const, label: 'N · 새로운 안내·지혜 나눔' },
                current: sn,
                onChange: (v: 'S' | 'N') => setSn(v),
              },
              {
                axis: '판단 기준',
                left: { code: 'F' as const, label: 'F · 따뜻한 공감·배려 우선' },
                right: { code: 'T' as const, label: 'T · 정확한 원칙·체계 우선' },
                current: ft,
                onChange: (v: 'F' | 'T') => setFt(v),
              },
              {
                axis: '근무 리듬',
                left: { code: 'J' as const, label: 'J · 정해진 규칙·일정 선호' },
                right: { code: 'P' as const, label: 'P · 상황 맞춘 탄력 운영 선호' },
                current: jp,
                onChange: (v: 'J' | 'P') => setJp(v),
              },
            ].map((item) => (
              <div
                key={item.axis}
                className="rounded-xl border border-[#E2E6EE] bg-[#FAFBFD] p-3 space-y-2"
              >
                <div className="text-xs font-semibold text-[#647084]">{item.axis}</div>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => item.onChange(item.left.code as never)}
                    className={`px-3 py-2 rounded-lg text-xs font-semibold text-left transition-colors cursor-pointer ${
                      item.current === item.left.code
                        ? 'bg-[#0F6B5D] text-white'
                        : 'bg-white border border-[#E2E6EE] text-[#475569] hover:border-[#0F6B5D]'
                    }`}
                  >
                    {item.left.label}
                  </button>
                  <button
                    type="button"
                    onClick={() => item.onChange(item.right.code as never)}
                    className={`px-3 py-2 rounded-lg text-xs font-semibold text-left transition-colors cursor-pointer ${
                      item.current === item.right.code
                        ? 'bg-[#0F6B5D] text-white'
                        : 'bg-white border border-[#E2E6EE] text-[#475569] hover:border-[#0F6B5D]'
                    }`}
                  >
                    {item.right.label}
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Right: Live Persona & Matched Jobs */}
          <div className="lg:col-span-7 rounded-xl border border-[#DCE5E1] bg-[#F7FAF9] p-5 sm:p-6 space-y-5">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <div>
                <span className="font-mono-num text-xs font-bold tracking-wider text-[#0F6B5D]">
                  시니어 성향 유형 · {activePersona.code}
                </span>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-[#141821] mt-1">
                  {activePersona.nickname}
                </h3>
              </div>
              <span className="text-xs font-semibold bg-white border border-[#D4E2DD] text-[#0F6B5D] px-3 py-1 rounded-lg">
                주력 직무: {activePersona.primaryWorkStyle === 'interpersonal' ? '대인관계형' : activePersona.primaryWorkStyle === 'technical' ? '기술·현장형' : '사무·기획형'}
              </span>
            </div>

            <p
              className={`text-[#343C4A] leading-relaxed break-keep ${
                largeText ? 'text-base' : 'text-sm sm:text-base'
              }`}
            >
              {activePersona.summary}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              {personaMatchedJobs.map(({ job, score }) => (
                <button
                  key={job.id}
                  type="button"
                  onClick={() => setDetailJob(job)}
                  className="text-left rounded-xl bg-white border border-[#DDE5E2] p-3.5 hover:border-[#0F6B5D] transition-colors cursor-pointer"
                >
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="font-semibold text-[#0F6B5D]">
                      {job.programCategory}
                    </span>
                    <span className="font-mono-num font-bold text-[#0F6B5D]">
                      유형 일치 {score}%
                    </span>
                  </div>
                  <div className="font-bold text-sm text-[#141821] line-clamp-1">
                    {job.title}
                  </div>
                  <div className="text-xs text-[#525B6C] mt-1">{job.monthlyPay}</div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Bottom Action Footer */}
      <div className="pt-4 border-t border-[#ECEFF4] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <p className="text-xs sm:text-sm text-[#525B6C]">
          더 정확한 나만의 16가지 유형 리포트와 맞춤 점수표가 궁금하시다면 10문항 정식 검사를 시작해보세요.
        </p>
        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onBrowseAllJobs}
            className="px-4 py-2.5 rounded-xl border border-[#D4DCE8] bg-white text-[#141821] text-sm font-semibold hover:bg-[#F4F6F9] transition-colors cursor-pointer"
          >
            전체 24개 사업단 보기
          </button>
          <button
            type="button"
            onClick={onStartQuiz}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#0F6B5D] text-white text-sm font-semibold hover:bg-[#0B554A] transition-colors cursor-pointer"
          >
            10문항 정밀 검사하기
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Job Detail Quick Modal */}
      {detailJob && (
        <div
          className="fixed inset-0 z-50 bg-[#141821]/50 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setDetailJob(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="quick-job-modal-title"
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl border border-[#E2E6EE] max-w-xl w-full max-h-[90vh] overflow-y-auto p-5 sm:p-6 space-y-5 shadow-xl"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="inline-block text-xs font-semibold text-[#0F6B5D] bg-[#EEF6F3] px-2.5 py-1 rounded-md mb-2">
                  {detailJob.programCategory}
                </span>
                <h3
                  id="quick-job-modal-title"
                  className="font-display text-xl font-bold text-[#141821] break-keep"
                >
                  {detailJob.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setDetailJob(null)}
                aria-label="상세 창 닫기"
                className="p-2 rounded-lg text-[#525B6C] hover:bg-[#F4F6F9] hover:text-[#141821] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <JobPhotoCard jobId={detailJob.id} title={detailJob.title} />

            <p className="text-sm sm:text-base text-[#343C4A] leading-relaxed break-keep">
              {detailJob.description}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm bg-[#F7F9FB] rounded-xl p-4 border border-[#E6EAF0]">
              <div className="flex items-start gap-2">
                <Wallet className="w-4 h-4 text-[#0F6B5D] shrink-0 mt-0.5" />
                <div>
                  <div className="text-[#647084] text-xs">활동비 · 급여</div>
                  <div className="font-semibold text-[#141821]">
                    {detailJob.monthlyPay}
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <Clock className="w-4 h-4 text-[#0F6B5D] shrink-0 mt-0.5" />
                <div>
                  <div className="text-[#647084] text-xs">근무 시간</div>
                  <div className="font-semibold text-[#141821]">
                    {detailJob.monthlyHours}
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-2 sm:col-span-2">
                <MapPin className="w-4 h-4 text-[#0F6B5D] shrink-0 mt-0.5" />
                <div>
                  <div className="text-[#647084] text-xs">주요 활동 장소</div>
                  <div className="font-semibold text-[#141821]">
                    {detailJob.workplace}
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <h4 className="text-sm font-bold text-[#141821]">주요 활동 내용</h4>
              <ul className="space-y-1.5">
                {detailJob.keyTasks.map((task) => (
                  <li
                    key={task}
                    className="flex items-start gap-2 text-sm text-[#343C4A]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#0F6B5D] shrink-0 mt-0.5" />
                    <span>{task}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl bg-[#F4FAF8] border border-[#D4E6DF] p-3.5 text-xs sm:text-sm text-[#1F3A34]">
              <strong>신청 방법:</strong> {detailJob.howToApply}
            </div>

            <div className="flex flex-wrap justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setDetailJob(null)}
                className="px-4 py-2.5 rounded-xl border border-[#D4DCE8] text-sm font-semibold text-[#475569] hover:bg-[#F4F6F9] cursor-pointer"
              >
                닫기
              </button>
              <button
                type="button"
                onClick={() => {
                  setDetailJob(null);
                  onStartQuiz();
                }}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#0F6B5D] text-white text-sm font-semibold hover:bg-[#0B554A] cursor-pointer"
              >
                내 성향과 정확도 검사하기
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
