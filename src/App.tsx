import React, { useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, Compass } from 'lucide-react';
import { QUIZ_QUESTIONS } from './data/seniorQuizData';
import { evaluateAssessment } from './utils/matchingAlgorithm';
import { HeroEditorialIllustration } from './components/SceneIllustration';
import { CheonanLogo } from './components/CheonanLogo';
import { QuizView } from './components/QuizView';
import { ResultView } from './components/ResultView';
import {
  AlgorithmGuideView,
  JobsDirectoryView,
  PersonasDirectoryView,
} from './components/ExploreViews';
import { HomeInteractiveExplorer } from './components/HomeInteractiveExplorer';

type AppTab = 'home' | 'quiz' | 'result' | 'types' | 'jobs' | 'guide';

export default function App() {
  const [activeTab, setActiveTab] = useState<AppTab>('home');
  const [largeText, setLargeText] = useState<boolean>(false);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [selectedHomeStep, setSelectedHomeStep] = useState<number | null>(null);

  const assessmentResult = useMemo(() => {
    if (Object.keys(answers).length < QUIZ_QUESTIONS.length) {
      return null;
    }
    return evaluateAssessment(answers);
  }, [answers]);

  const handleStartQuiz = () => {
    setAnswers({});
    setCurrentQuestionIndex(0);
    setActiveTab('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectOption = (questionId: number, optionId: string) => {
    setAnswers((prev) => ({ ...prev, [questionId]: optionId }));
  };

  const handleNext = () => {
    if (currentQuestionIndex < QUIZ_QUESTIONS.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handlePrev = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex((prev) => prev - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleComplete = () => {
    setActiveTab('result');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateTo = (tab: AppTab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F7F9] text-[#141821]">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-xs border-b border-[#E2E6EE]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Brand logo lockup */}
          <button
            type="button"
            onClick={() => navigateTo('home')}
            aria-label="사회복지법인 중문복지재단 천안시시니어클럽 홈으로"
            className="whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F6B5D] rounded-lg"
          >
            <CheonanLogo />
          </button>

          {/* Zone 2: 4 concise single-line nav links */}
          <nav
            aria-label="주요 메뉴"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#525B6C]"
          >
            <button
              type="button"
              onClick={() =>
                navigateTo(assessmentResult ? 'result' : 'home')
              }
              className={`hover:text-[#141821] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'home' || activeTab === 'quiz' || activeTab === 'result'
                  ? 'text-[#0F6B5D] font-semibold'
                  : ''
              }`}
            >
              성향검사
            </button>
            <button
              type="button"
              onClick={() => navigateTo('types')}
              className={`hover:text-[#141821] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'types' ? 'text-[#0F6B5D] font-semibold' : ''
              }`}
            >
              16가지 유형
            </button>
            <button
              type="button"
              onClick={() => navigateTo('jobs')}
              className={`hover:text-[#141821] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'jobs' ? 'text-[#0F6B5D] font-semibold' : ''
              }`}
            >
              일자리 도감
            </button>
            <button
              type="button"
              onClick={() => navigateTo('guide')}
              className={`hover:text-[#141821] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'guide' ? 'text-[#0F6B5D] font-semibold' : ''
              }`}
            >
              매칭 원리
            </button>
          </nav>

          {/* Zone 3: 1 primary CTA */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={handleStartQuiz}
              className="px-4 py-2 rounded-xl bg-[#0F6B5D] text-white text-sm font-semibold hover:bg-[#0B554A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {activeTab === 'quiz' ? '처음부터 다시' : '성향검사 시작'}
            </button>
          </div>
        </div>

        {/* Mobile Secondary Quick Nav (keeps header compact <= 15% viewport height) */}
        <nav
          aria-label="모바일 메뉴"
          className="flex md:hidden items-center justify-around border-t border-[#ECEFF4] px-2 py-2 text-xs font-medium text-[#525B6C] bg-white"
        >
          <button
            type="button"
            onClick={() => navigateTo(assessmentResult ? 'result' : 'home')}
            className={`px-2 py-1 whitespace-nowrap shrink-0 ${
              activeTab === 'home' || activeTab === 'quiz' || activeTab === 'result'
                ? 'text-[#0F6B5D] font-semibold'
                : ''
            }`}
          >
            성향검사
          </button>
          <button
            type="button"
            onClick={() => navigateTo('types')}
            className={`px-2 py-1 whitespace-nowrap shrink-0 ${
              activeTab === 'types' ? 'text-[#0F6B5D] font-semibold' : ''
            }`}
          >
            16가지 유형
          </button>
          <button
            type="button"
            onClick={() => navigateTo('jobs')}
            className={`px-2 py-1 whitespace-nowrap shrink-0 ${
              activeTab === 'jobs' ? 'text-[#0F6B5D] font-semibold' : ''
            }`}
          >
            일자리 도감
          </button>
          <button
            type="button"
            onClick={() => navigateTo('guide')}
            className={`px-2 py-1 whitespace-nowrap shrink-0 ${
              activeTab === 'guide' ? 'text-[#0F6B5D] font-semibold' : ''
            }`}
          >
            매칭 원리
          </button>
        </nav>
      </header>

      {/* Workspace Accessibility Utility Strip (outside header) */}
      <div className="no-print border-b border-[#E7EBF1] bg-[#FAFBFD]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-2.5 flex items-center justify-between gap-4 text-xs sm:text-sm text-[#525B6C]">
          <span>
            사회복지법인 중문복지재단 천안시시니어클럽 노인일자리(공익·역량활용·공동체·취업알선) 성향 진단
          </span>
          <div className="flex items-center gap-2 shrink-0">
            <span className="hidden sm:inline text-xs text-[#647084]">
              글자 크기
            </span>
            <div className="inline-flex rounded-lg bg-[#E9EDF2] p-0.5">
              <button
                type="button"
                onClick={() => setLargeText(false)}
                className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  !largeText
                    ? 'bg-white text-[#141821] shadow-xs'
                    : 'text-[#525B6C]'
                }`}
              >
                보통
              </button>
              <button
                type="button"
                onClick={() => setLargeText(true)}
                className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  largeText
                    ? 'bg-white text-[#141821] shadow-xs'
                    : 'text-[#525B6C]'
                }`}
              >
                큰 글씨
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1">
        {activeTab === 'home' && (
          <div className="mx-auto max-w-6xl px-4 sm:px-6 py-10 sm:py-16 space-y-16">
            {/* Hero 2-Column Split */}
            <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
                <div className="text-sm font-medium text-[#0F6B5D]">
                  10문항 생활 성향 분석 · 약 3분 소요
                </div>

                <h1
                  className={`font-display font-bold text-[#141821] leading-tight text-balance ${
                    largeText
                      ? 'text-3xl sm:text-5xl'
                      : 'text-3xl sm:text-[42px]'
                  }`}
                >
                  내 삶의 리듬과 성향에 꼭 맞는 노인일자리 찾기
                </h1>

                <p
                  className={`text-[#475565] leading-relaxed max-w-xl break-keep text-pretty ${
                    largeText ? 'text-lg sm:text-xl' : 'text-base sm:text-lg'
                  }`}
                >
                  평소 좋아하시는 활동 공간, 체력 부담 정도, 대인관계·기술·사무 성향,
                  원하시는 근무 시간을 바탕으로 16가지 시니어 직무 MBTI와 천안시시니어클럽 맞춤 노인일자리를 추천해드립니다.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={handleStartQuiz}
                    className="inline-flex items-center gap-2.5 px-7 py-4 rounded-xl bg-[#0F6B5D] text-white font-semibold text-base sm:text-lg hover:bg-[#0B554A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Compass className="w-5 h-5" />
                    무료 성향검사 시작하기
                    <ArrowRight className="w-5 h-5" />
                  </button>

                  {assessmentResult && (
                    <button
                      type="button"
                      onClick={() => navigateTo('result')}
                      className="inline-flex items-center gap-2 px-5 py-4 rounded-xl border border-[#D4DCE8] bg-white text-[#141821] font-medium text-base hover:bg-[#F4F6F9] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      이전 검사 결과 보기 ({assessmentResult.mbtiCode})
                    </button>
                  )}
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#525B6C]">
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-[#0F6B5D]" />
                    회원가입 없이 바로 확인
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-[#0F6B5D]" />
                    천안시시니어클럽 24개 사업단 매칭
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-[#0F6B5D]" />
                    신청 방법·예상 급여 안내
                  </span>
                </div>
              </div>

              <div className="lg:col-span-6 flex">
                <HeroEditorialIllustration className="w-full min-h-[300px] lg:h-full" />
              </div>
            </section>

            {/* 4-Column Interactive Summary Strip below Hero Split */}
            <section
              aria-label="검사 구성 요약"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
            >
              {[
                {
                  step: 1,
                  num: '01',
                  title: '신체 활동 수준 반영',
                  desc: '실내 좌식형, 균형 이동형, 야외 활력형 3단계로 무리 없는 현장을 선별합니다.',
                },
                {
                  step: 2,
                  num: '02',
                  title: '3대 업무 성격 분석',
                  desc: '대인관계형, 기술·현장형, 사무·기획형 비중을 정밀하게 계산합니다.',
                },
                {
                  step: 3,
                  num: '03',
                  title: '근로 시간 리듬 매칭',
                  desc: '월 30시간 공익활동부터 월 60시간 역량활용, 공동체사업단까지 연결합니다.',
                },
                {
                  step: 4,
                  num: '04',
                  title: '16가지 시니어 MBTI',
                  desc: '소통·집중, 실무·기획, 공감·체계, 안정·유연 4축 성향 리포트를 제공합니다.',
                },
              ].map((card) => {
                const isSelected = selectedHomeStep === card.step;
                return (
                  <button
                    key={card.num}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => {
                      setSelectedHomeStep(card.step);
                      document
                        .getElementById('home-interactive-explorer')
                        ?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                    }}
                    className={`text-left rounded-2xl border p-6 space-y-2 transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#F4FAF8] border-[#0F6B5D] ring-1 ring-[#0F6B5D]'
                        : 'bg-white border-[#E2E6EE] hover:border-[#0F6B5D]/60 hover:bg-[#FAFDFC]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono-num text-sm font-semibold text-[#0F6B5D]">
                        {card.num}.
                      </span>
                      <span className="text-[11px] font-medium text-[#0F6B5D]">
                        {isSelected ? '선택됨' : '체험하기'}
                      </span>
                    </div>
                    <h2 className="font-sans font-bold text-base text-[#141821]">
                      {card.title}
                    </h2>
                    <p className="text-sm text-[#525B6C] leading-relaxed break-keep">
                      {card.desc}
                    </p>
                  </button>
                );
              })}
            </section>

            {/* Interactive Quick Job & MBTI Explorer */}
            <HomeInteractiveExplorer
              largeText={largeText}
              selectedStep={selectedHomeStep}
              onSelectStep={setSelectedHomeStep}
              onStartQuiz={handleStartQuiz}
              onBrowseAllJobs={() => navigateTo('jobs')}
            />

            {/* Quick Explore Links Section */}
            <section className="bg-white rounded-2xl border border-[#E2E6EE] p-6 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="space-y-2 max-w-2xl">
                <h2 className="font-display text-xl sm:text-2xl font-bold text-[#141821]">
                  천안시시니어클럽에는 어떤 일자리들이 있을까요?
                </h2>
                <p className="text-sm sm:text-base text-[#525B6C] leading-relaxed break-keep">
                  아동안전돌봄이·에코천안 등 공익활동부터 시니어금융서비스지원단·남산의봄·카페 별무리·너두나두 호두과자까지 24개 실제 사업단을 미리 둘러보실 수 있습니다.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => navigateTo('jobs')}
                  className="px-5 py-3 rounded-xl border border-[#D4DCE8] bg-white text-[#141821] text-sm font-semibold hover:bg-[#F4F6F9] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  일자리 24선 둘러보기
                </button>
                <button
                  type="button"
                  onClick={() => navigateTo('types')}
                  className="px-5 py-3 rounded-xl border border-[#D4DCE8] bg-white text-[#141821] text-sm font-semibold hover:bg-[#F4F6F9] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  16가지 유형 보기
                </button>
              </div>
            </section>
          </div>
        )}

        {activeTab === 'quiz' && (
          <QuizView
            currentIndex={currentQuestionIndex}
            answers={answers}
            largeText={largeText}
            onSelectOption={handleSelectOption}
            onPrev={handlePrev}
            onNext={handleNext}
            onComplete={handleComplete}
            onCancel={() => navigateTo('home')}
          />
        )}

        {activeTab === 'result' && assessmentResult && (
          <ResultView
            result={assessmentResult}
            largeText={largeText}
            onRetake={handleStartQuiz}
            onOpenGuide={() => navigateTo('guide')}
          />
        )}

        {activeTab === 'result' && !assessmentResult && (
          <div className="mx-auto max-w-xl px-4 py-16 text-center space-y-4">
            <h2 className="font-display text-2xl font-bold text-[#141821]">
              아직 완료된 성향검사가 없습니다
            </h2>
            <p className="text-sm text-[#525B6C]">
              10가지 생활 질문에 답해주시면 맞춤 노인일자리 결과를 바로 확인하실 수 있습니다.
            </p>
            <button
              type="button"
              onClick={handleStartQuiz}
              className="px-6 py-3 rounded-xl bg-[#0F6B5D] text-white text-sm font-semibold hover:bg-[#0B554A] transition-colors cursor-pointer"
            >
              성향검사 시작하기
            </button>
          </div>
        )}

        {activeTab === 'types' && (
          <PersonasDirectoryView
            largeText={largeText}
            onStartQuiz={handleStartQuiz}
          />
        )}

        {activeTab === 'jobs' && (
          <JobsDirectoryView
            largeText={largeText}
            onStartQuiz={handleStartQuiz}
          />
        )}

        {activeTab === 'guide' && (
          <AlgorithmGuideView
            largeText={largeText}
            onStartQuiz={handleStartQuiz}
          />
        )}
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-[#E2E6EE] bg-white mt-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs sm:text-sm text-[#525B6C]">
          <div className="flex flex-wrap items-center gap-3">
            <CheonanLogo compact />
            <span aria-hidden="true">·</span>
            <span>시니어 일자리 성향 테스트 및 맞춤 직무 안내</span>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <span>충남 천안시 동남구 천안천공원3길 27-20 어르신일자리복지센터 2층</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-num">문의 041-415-2000</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
