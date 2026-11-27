import React from 'react';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/seniorQuizData';

interface QuizViewProps {
  currentIndex: number;
  answers: Record<number, string>;
  largeText: boolean;
  onSelectOption: (questionId: number, optionId: string) => void;
  onPrev: () => void;
  onNext: () => void;
  onComplete: () => void;
  onCancel: () => void;
}

export const QuizView: React.FC<QuizViewProps> = ({
  currentIndex,
  answers,
  largeText,
  onSelectOption,
  onPrev,
  onNext,
  onComplete,
  onCancel,
}) => {
  const question = QUIZ_QUESTIONS[currentIndex];
  const total = QUIZ_QUESTIONS.length;
  const selectedId = answers[question.id];
  const answeredCount = Object.keys(answers).length;
  const progressPercent = Math.round(((currentIndex + 1) / total) * 100);
  const isLast = currentIndex === total - 1;

  const optionLetters = ['가', '나', '다', '라'];

  return (
    <section
      aria-label="시니어 일자리 성향 검사 문항"
      className="mx-auto max-w-4xl px-4 sm:px-6 py-8 sm:py-12"
    >
      {/* Progress Header */}
      <div className="mb-8">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-3">
          <div className="flex items-center gap-3 text-sm text-[#525B6C]">
            <span className="font-mono-num font-semibold text-[#0F6B5D]">
              문항 {String(currentIndex + 1).padStart(2, '0')} / {total}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-medium text-[#141821]">
              {question.domain}
            </span>
            <span aria-hidden="true">·</span>
            <span>{question.title}</span>
          </div>

          <button
            type="button"
            onClick={onCancel}
            className="text-sm font-medium text-[#525B6C] hover:text-[#141821] underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            처음 화면으로
          </button>
        </div>

        <div
          className="h-2.5 w-full rounded-full bg-[#E3E7EE] overflow-hidden"
          role="progressbar"
          aria-valuenow={progressPercent}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div
            className="h-full bg-[#0F6B5D] transition-transform duration-200 origin-left"
            style={{ transform: `scaleX(${progressPercent / 100})` }}
          />
        </div>

        {/* Step dots / quick jump for answered questions */}
        <div className="mt-3 flex items-center justify-between text-xs text-[#647084]">
          <span>천천히 읽어보시고 평소에 가장 가까운 보기를 눌러주세요.</span>
          <span className="font-mono-num">
            응답 완료 {answeredCount}/{total}
          </span>
        </div>
      </div>

      {/* Question Card */}
      <div className="bg-white rounded-2xl border border-[#E2E6EE] p-6 sm:p-10 shadow-xs">
        <h2
          className={`font-display font-bold text-[#141821] leading-snug text-balance mb-7 ${
            largeText ? 'text-2xl sm:text-3xl' : 'text-xl sm:text-2xl'
          }`}
        >
          {question.prompt}
        </h2>

        <div className="space-y-3.5" role="radiogroup" aria-label={question.prompt}>
          {question.options.map((option, idx) => {
            const isSelected = selectedId === option.id;
            return (
              <button
                key={option.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => onSelectOption(question.id, option.id)}
                className={`w-full text-left rounded-xl border p-4 sm:p-5 transition-colors duration-150 flex items-start gap-4 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F6B5D] ${
                  isSelected
                    ? 'bg-[#EEF6F4] border-[#0F6B5D] text-[#141821]'
                    : 'bg-[#FAFBFD] border-[#E2E6EE] text-[#141821] hover:bg-[#F1F5F8] hover:border-[#C7D0DF]'
                }`}
              >
                <span
                  className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-sm font-semibold transition-colors ${
                    isSelected
                      ? 'bg-[#0F6B5D] text-white'
                      : 'bg-white border border-[#D4DCE8] text-[#475569]'
                  }`}
                >
                  {isSelected ? <Check className="w-4 h-4" /> : optionLetters[idx]}
                </span>

                <span className="flex-1">
                  <span
                    className={`block font-semibold leading-snug ${
                      largeText ? 'text-lg sm:text-xl' : 'text-base sm:text-lg'
                    }`}
                  >
                    {option.label}
                  </span>
                  <span
                    className={`block mt-1 text-[#525B6C] leading-relaxed ${
                      largeText ? 'text-base' : 'text-sm'
                    }`}
                  >
                    {option.subLabel}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Navigation Controls */}
        <div className="mt-8 pt-6 border-t border-[#ECEFF4] flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onPrev}
            disabled={currentIndex === 0}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-[#D4DCE8] bg-white text-[#141821] font-medium text-base hover:bg-[#F4F6F9] disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            이전 문항
          </button>

          {!isLast ? (
            <button
              type="button"
              onClick={onNext}
              disabled={!selectedId}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#0F6B5D] text-white font-semibold text-base hover:bg-[#0B554A] disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              다음 문항
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={onComplete}
              disabled={answeredCount < total}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#0F6B5D] text-white font-semibold text-base hover:bg-[#0B554A] disabled:opacity-40 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              내 맞춤 일자리 결과 보기
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </section>
  );
};
