import React, { useMemo, useState } from 'react';
import { Search, ArrowRight } from 'lucide-react';
import {
  MBTI_PERSONAS,
  PHYSICAL_LEVEL_META,
  QUIZ_QUESTIONS,
  SENIOR_JOBS,
  WORK_STYLE_META,
} from '../data/seniorQuizData';
import {
  MbtiCode,
  PhysicalLevel,
  SeniorProgramCategory,
  WorkStyleType,
} from '../types/seniorJob';
import {
  JobPhotoCard,
  PersonaSceneIllustration,
} from './SceneIllustration';

interface DirectoryCommonProps {
  largeText: boolean;
  onStartQuiz: () => void;
}

export const PersonasDirectoryView: React.FC<DirectoryCommonProps> = ({
  largeText,
  onStartQuiz,
}) => {
  const [styleFilter, setStyleFilter] = useState<WorkStyleType | 'all'>('all');
  const [selectedCode, setSelectedCode] = useState<MbtiCode>('ESFJ');

  const personas = useMemo(() => {
    const all = Object.values(MBTI_PERSONAS);
    return styleFilter === 'all'
      ? all
      : all.filter((p) => p.primaryWorkStyle === styleFilter);
  }, [styleFilter]);

  const activePersona = MBTI_PERSONAS[selectedCode];

  const matchingJobsForPersona = useMemo(() => {
    const letters = activePersona.code.split('');
    return SENIOR_JOBS.filter(
      (j) =>
        j.primaryWorkStyle === activePersona.primaryWorkStyle ||
        j.idealMbtiTraits.filter((t) => letters.includes(t)).length >= 3
    ).slice(0, 3);
  }, [activePersona]);

  return (
    <section
      aria-label="16가지 시니어 일자리 MBTI 유형 도감"
      className="mx-auto max-w-6xl px-4 sm:px-6 py-8 sm:py-12 space-y-8"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#141821]">
            16가지 시니어 직무 성향 유형
          </h1>
          <p className="text-sm sm:text-base text-[#525B6C] mt-1.5">
            유형을 누르시면 해당 성향의 강점과 잘 어울리는 노인일자리를 확인하실 수 있습니다.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 p-1 bg-[#E9EDF2] rounded-xl">
          {(
            [
              ['all', '전체 16유형'],
              ['interpersonal', '대인관계형'],
              ['technical', '기술·현장형'],
              ['clerical', '사무·기획형'],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setStyleFilter(key)}
              className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                styleFilter === key
                  ? 'bg-white text-[#141821] shadow-xs'
                  : 'text-[#525B6C] hover:text-[#141821]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* 16 Type Selector Grid */}
        <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-3">
          {personas.map((p) => {
            const isActive = p.code === selectedCode;
            return (
              <button
                key={p.code}
                type="button"
                onClick={() => setSelectedCode(p.code)}
                className={`text-left rounded-xl border p-4 transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#EEF6F4] border-[#0F6B5D] text-[#141821]'
                    : 'bg-white border-[#E2E6EE] hover:border-[#C5CFDF]'
                }`}
              >
                <div className="font-mono-num text-sm font-bold text-[#0F6B5D]">
                  {p.code}
                </div>
                <div className="mt-1 font-semibold text-sm text-[#141821] leading-snug">
                  {p.nickname}
                </div>
                <div className="mt-1.5 text-xs text-[#647084]">
                  {WORK_STYLE_META[p.primaryWorkStyle].label}
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Persona Detail Panel */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-[#E2E6EE] p-6 space-y-5">
          <PersonaSceneIllustration
            theme={activePersona.sceneTheme}
            code={activePersona.code}
          />

          <div>
            <div className="text-xs text-[#525B6C] mb-1">
              {activePersona.code} ·{' '}
              {WORK_STYLE_META[activePersona.primaryWorkStyle].label}
            </div>
            <h2
              className={`font-display font-bold text-[#141821] ${
                largeText ? 'text-2xl' : 'text-xl'
              }`}
            >
              {activePersona.nickname}
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#343C4A] leading-relaxed">
              {activePersona.summary}
            </p>
          </div>

          <div className="pt-4 border-t border-[#ECEFF4]">
            <h3 className="text-sm font-semibold text-[#141821] mb-2">
              대표 추천 일자리 예시
            </h3>
            <ul className="space-y-2">
              {matchingJobsForPersona.map((job) => (
                <li
                  key={job.id}
                  className="rounded-lg bg-[#F7F9FB] border border-[#E6EAF0] px-3.5 py-2.5 text-sm"
                >
                  <div className="font-semibold text-[#141821]">{job.title}</div>
                  <div className="text-xs text-[#525B6C] mt-0.5">
                    {job.programCategory} · {job.monthlyPay}
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <button
            type="button"
            onClick={onStartQuiz}
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#0F6B5D] text-white font-semibold text-sm hover:bg-[#0B554A] transition-colors cursor-pointer"
          >
            나의 정확한 성향 검사해보기
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};

export const JobsDirectoryView: React.FC<DirectoryCommonProps> = ({
  largeText,
  onStartQuiz,
}) => {
  const [category, setCategory] = useState<SeniorProgramCategory | 'all'>('all');
  const [workStyle, setWorkStyle] = useState<WorkStyleType | 'all'>('all');
  const [physical, setPhysical] = useState<PhysicalLevel | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = useMemo(() => {
    return SENIOR_JOBS.filter((job) => {
      if (category !== 'all' && job.programCategory !== category) return false;
      if (workStyle !== 'all' && job.primaryWorkStyle !== workStyle) return false;
      if (physical !== 'all' && job.recommendedPhysicalLevel !== physical)
        return false;
      if (searchQuery.trim()) {
        const q = searchQuery.trim().toLowerCase();
        return (
          job.title.toLowerCase().includes(q) ||
          job.description.toLowerCase().includes(q) ||
          job.workplace.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [category, workStyle, physical, searchQuery]);

  return (
    <section
      aria-label="한국 노인일자리 전체 도감"
      className="mx-auto max-w-6xl px-4 sm:px-6 py-8 sm:py-12 space-y-8"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#141821]">
            천안시시니어클럽 노인일자리 24선 전체 안내
          </h1>
          <p className="text-sm sm:text-base text-[#525B6C] mt-1.5">
            공익활동사업, 노인역량활용사업, 공동체사업단(남산의봄·별무리·호두과자 등), 취업알선형 일자리를 찾아보세요.
          </p>
        </div>
        <button
          type="button"
          onClick={onStartQuiz}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0F6B5D] text-white text-sm font-semibold hover:bg-[#0B554A] transition-colors whitespace-nowrap shrink-0 self-start cursor-pointer"
        >
          나에게 맞는 일자리 찾기
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl border border-[#E2E6EE] p-5 space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          {(
            [
              'all',
              '공익활동사업',
              '노인역량활용사업',
              '공동체사업단',
              '취업알선형',
            ] as const
          ).map((prog) => (
            <button
              key={prog}
              type="button"
              onClick={() => setCategory(prog)}
              className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                category === prog
                  ? 'bg-[#0F6B5D] text-white'
                  : 'bg-[#F4F6F9] text-[#475569] hover:bg-[#E7ECF2]'
              }`}
            >
              {prog === 'all' ? '전체 사업' : prog}
            </button>
          ))}
        </div>

        <div className="pt-3 border-t border-[#ECEFF4] grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="relative">
            <Search className="w-4 h-4 text-[#647084] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="직무명 또는 근무지 검색 (예: 도서관, 카페)"
              aria-label="직무명 또는 근무지 검색"
              className="w-full rounded-xl border border-[#D4DCE8] bg-[#FAFBFD] pl-10 pr-3 py-2 text-sm text-[#141821] focus:bg-white focus:border-[#0F6B5D] focus:outline-none"
            />
          </div>

          <select
            value={workStyle}
            onChange={(e) =>
              setWorkStyle(e.target.value as WorkStyleType | 'all')
            }
            aria-label="업무 성격 필터"
            className="rounded-xl border border-[#D4DCE8] bg-[#FAFBFD] px-3.5 py-2 text-sm text-[#141821]"
          >
            <option value="all">모든 업무 성격</option>
            <option value="interpersonal">대인관계형 (소통·돌봄)</option>
            <option value="technical">기술·현장형 (손재주·현장)</option>
            <option value="clerical">사무·기획형 (행정·해설)</option>
          </select>

          <select
            value={physical}
            onChange={(e) => {
              const v = e.target.value;
              setPhysical(v === 'all' ? 'all' : (Number(v) as PhysicalLevel));
            }}
            aria-label="신체 활동 수준 필터"
            className="rounded-xl border border-[#D4DCE8] bg-[#FAFBFD] px-3.5 py-2 text-sm text-[#141821]"
          >
            <option value="all">모든 신체 활동 수준</option>
            <option value="1">실내·좌식 중심 (부담 최소)</option>
            <option value="2">균형·실내외 이동형</option>
            <option value="3">활발한 야외·현장형</option>
          </select>
        </div>
      </div>

      {/* Results Count */}
      <div className="text-sm text-[#525B6C]">
        총 <span className="font-mono-num font-semibold text-[#141821]">{filtered.length}</span>개 일자리가 검색되었습니다.
      </div>

      {filtered.length === 0 ? (
        <div className="bg-white rounded-2xl border border-[#E2E6EE] p-10 text-center text-[#525B6C]">
          조건에 해당하는 일자리가 없습니다. 필터 조건을 완화해 다시 확인해보세요.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filtered.map((job) => (
            <article
              key={job.id}
              className="bg-white rounded-2xl border border-[#E2E6EE] p-6 space-y-3"
            >
              <JobPhotoCard jobId={job.id} title={job.title} />

              <div className="flex flex-wrap items-center gap-2 text-xs text-[#525B6C]">
                <span className="font-semibold text-[#0F6B5D]">
                  {job.programCategory}
                </span>
                <span aria-hidden="true">·</span>
                <span>{WORK_STYLE_META[job.primaryWorkStyle].label}</span>
                <span aria-hidden="true">·</span>
                <span>
                  {PHYSICAL_LEVEL_META[job.recommendedPhysicalLevel].shortLabel}
                </span>
              </div>

              <h3
                className={`font-bold text-[#141821] ${
                  largeText ? 'text-xl' : 'text-lg'
                }`}
              >
                {job.title}
              </h3>

              <p className="text-sm text-[#475569] leading-relaxed">
                {job.description}
              </p>

              <div className="pt-3 border-t border-[#ECEFF4] grid grid-cols-2 gap-3 text-xs">
                <div>
                  <span className="text-[#647084] block">보수/활동비</span>
                  <span className="font-semibold text-[#141821]">
                    {job.monthlyPay}
                  </span>
                </div>
                <div>
                  <span className="text-[#647084] block">근무 시간</span>
                  <span className="font-semibold text-[#141821]">
                    {job.monthlyHours}
                  </span>
                </div>
                <div className="col-span-2">
                  <span className="text-[#647084] block">신청 안내</span>
                  <span className="font-medium text-[#0F6B5D]">
                    {job.howToApply}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
};

export const AlgorithmGuideView: React.FC<DirectoryCommonProps> = ({
  onStartQuiz,
}) => {
  return (
    <section
      aria-label="성향 분석 및 한국 노인일자리 매칭 원리 안내"
      className="mx-auto max-w-5xl px-4 sm:px-6 py-8 sm:py-12 space-y-10"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#141821]">
            10문항 성향 로직 및 노인일자리 매칭 설계
          </h1>
          <p className="text-sm sm:text-base text-[#525B6C] mt-1.5">
            신체 활동 수준, 업무 성격(대인관계·기술·사무), 근로 시간 선호도를 결합한 매칭 구조입니다.
          </p>
        </div>
        <button
          type="button"
          onClick={onStartQuiz}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0F6B5D] text-white text-sm font-semibold hover:bg-[#0B554A] transition-colors whitespace-nowrap shrink-0 self-start cursor-pointer"
        >
          직접 검사해보기
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* 1. Scoring Weights */}
      <div className="bg-white rounded-2xl border border-[#E2E6EE] p-6 sm:p-8 space-y-6">
        <h2 className="font-display text-xl font-bold text-[#141821]">
          01. 일자리 적합도 계산 알고리즘 (총 100점 만점)
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              weight: '40%',
              title: '업무 성격 벡터 유사도',
              desc: '대인관계형·기술형·사무형 점수 비율과 각 직무의 요구 역량 벡터를 코사인 유사도로 계산합니다.',
            },
            {
              weight: '25%',
              title: 'MBTI 4축 성향 일치도',
              desc: 'E/I(소통·집중), S/N(실무·기획), F/T(공감·체계), J/P(안정·유연) 축이 직무 특성과 맞는지 평가합니다.',
            },
            {
              weight: '20%',
              title: '신체 활동 수준 적합도',
              desc: '실내 좌식(1단계), 균형 이동(2단계), 야외 활력(3단계) 체력 수준 차이에 따라 가중·감점합니다.',
            },
            {
              weight: '15%',
              title: '근로 시간·사업 리듬',
              desc: '월 30시간 공익활동형, 월 60시간 역량활용형, 주 4~5일 공동체·취업형 선호와 매칭합니다.',
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-xl bg-[#F7F9FB] border border-[#E6EAF0] p-4"
            >
              <div className="font-mono-num text-2xl font-bold text-[#0F6B5D]">
                {item.weight}
              </div>
              <div className="font-semibold text-sm text-[#141821] mt-1">
                {item.title}
              </div>
              <p className="text-xs text-[#525B6C] mt-1.5 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* 2. Cheonan Senior Club 4 Programs */}
      <div className="bg-white rounded-2xl border border-[#E2E6EE] p-6 sm:p-8 space-y-5">
        <h2 className="font-display text-xl font-bold text-[#141821]">
          02. 천안시시니어클럽 노인일자리 4대 사업 구조 및 신청 안내
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-[#E2E6EE] text-xs text-[#525B6C]">
                <th className="py-3 pr-4 font-semibold">사업 유형</th>
                <th className="py-3 pr-4 font-semibold">참여 대상 (천안시 거주)</th>
                <th className="py-3 pr-4 font-semibold">근무 시간 · 보수</th>
                <th className="py-3 font-semibold">천안시시니어클럽 대표 사업단</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#ECEFF4] text-[#343C4A]">
              <tr>
                <td className="py-3.5 pr-4 font-semibold text-[#141821]">
                  노인공익활동사업
                </td>
                <td className="py-3.5 pr-4">만 65세 이상 기초연금 수급자</td>
                <td className="py-3.5 pr-4 font-mono-num">
                  월 30시간 · 약 29만 원
                </td>
                <td className="py-3.5">
                  아동안전돌봄이, 학교가꿈이·급식돌봄이, 마을사랑, 도시농부, 에코천안
                </td>
              </tr>
              <tr>
                <td className="py-3.5 pr-4 font-semibold text-[#141821]">
                  노인역량활용사업
                </td>
                <td className="py-3.5 pr-4">만 65세 이상 (일부 60세 이상)</td>
                <td className="py-3.5 pr-4 font-mono-num">
                  월 60시간 · 약 63~76만 원
                </td>
                <td className="py-3.5">
                  시니어금융서비스지원단, 공공의료서포터즈, 도서관서포터즈, 가스안전관리원
                </td>
              </tr>
              <tr>
                <td className="py-3.5 pr-4 font-semibold text-[#141821]">
                  공동체사업단 (시장형)
                </td>
                <td className="py-3.5 pr-4">만 60세 이상 사업 적합자</td>
                <td className="py-3.5 pr-4 font-mono-num">
                  근로계약 기준 · 35~135만 원+
                </td>
                <td className="py-3.5">
                  남산의봄·버들의봄, 카페 별무리, 너두나두 호두과자, 고기밥상, GS25, 별꽃공작소
                </td>
              </tr>
              <tr>
                <td className="py-3.5 pr-4 font-semibold text-[#141821]">
                  취업알선형 (민간연계)
                </td>
                <td className="py-3.5 pr-4">만 60세 이상 취업 희망자</td>
                <td className="py-3.5 pr-4 font-mono-num">
                  최저임금 이상 · 120~230만 원
                </td>
                <td className="py-3.5">
                  천안 아파트·상가 시설경비, 복지기관 셔틀운전, 병원·사업장 미화
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="rounded-xl bg-[#EEF6F4] border border-[#CFE3DC] p-4 text-sm text-[#1F3A34] space-y-1.5">
          <div className="font-semibold">사회복지법인 중문복지재단 천안시시니어클럽 신청 안내</div>
          <p className="text-xs sm:text-sm leading-relaxed">
            <strong>방문 접수처:</strong> 충청남도 천안시 동남구 천안천공원3길 27-20, 어르신일자리복지센터 2층 (신분증 및 주민등록등본 지참)
          </p>
          <p className="text-xs sm:text-sm leading-relaxed">
            <strong>문의 전화:</strong> 041-415-2000 · 연말 통합 집중 모집 및 잔여 인원 상시 접수 (온라인: 노인일자리 여기 seniorro.or.kr)
          </p>
        </div>
      </div>

      {/* 3. Question Logic Reference */}
      <div className="bg-white rounded-2xl border border-[#E2E6EE] p-6 sm:p-8 space-y-5">
        <h2 className="font-display text-xl font-bold text-[#141821]">
          03. 10개 문항별 성향 연결 로직 요약
        </h2>
        <div className="space-y-4">
          {QUIZ_QUESTIONS.map((q) => (
            <div
              key={q.id}
              className="rounded-xl border border-[#E6EAF0] p-4 space-y-2"
            >
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#525B6C]">
                <span className="font-mono-num font-semibold text-[#0F6B5D]">
                  Q{String(q.id).padStart(2, '0')}
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-semibold text-[#141821]">{q.domain}</span>
                <span aria-hidden="true">·</span>
                <span>{q.title}</span>
              </div>
              <div className="font-medium text-sm text-[#141821]">
                {q.prompt}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                {q.options.map((opt, idx) => (
                  <div
                    key={opt.id}
                    className="text-xs bg-[#FAFBFD] rounded-lg px-3 py-2 border border-[#ECEFF4] text-[#475569]"
                  >
                    <span className="font-semibold text-[#141821]">
                      보기 {idx + 1}:
                    </span>{' '}
                    {opt.logicSummary}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
