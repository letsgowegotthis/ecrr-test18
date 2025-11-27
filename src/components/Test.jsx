'use client'

/**
 * Test.jsx - ECR-R 테스트 진행 화면
 *
 * @description 36개 질문에 대한 7점 리커트 척도 응답을 수집하는 컴포넌트
 *
 * @props
 * - questions: 질문 배열 (36개)
 * - answers: 현재 응답 객체 { questionId: value }
 * - onAnswer: 응답 핸들러 (questionId, value) => void
 * - onFinish: 완료 핸들러 () => void
 * - progress: 진행률 (0-100)
 * - canFinish: 완료 버튼 활성화 여부
 *
 * 디자인 특징:
 * - 7점 척도 버튼 크기 차등 (1,7 가장 큼 → 4 가장 작음)
 * - Disagree(보라색) / Agree(청록색) 색상 구분
 * - 선택 시 확대 애니메이션
 * - sticky 진행률 헤더
 * - 하단 고정 완료 버튼
 */

import React, { useEffect, useRef } from 'react';
import { 
  ArrowRight, 
  CheckCircle2, 
  AlertCircle,
  ChevronUp,
  Brain,
  Heart
} from 'lucide-react';

// ═══════════════════════════════════════════════════════════════
// CONSTANTS
// ═══════════════════════════════════════════════════════════════

const SCALE_OPTIONS = [
  { value: 1, label: '전혀 동의하지 않음', labelEn: 'Strongly Disagree' },
  { value: 2, label: '동의하지 않음', labelEn: 'Disagree' },
  { value: 3, label: '약간 동의하지 않음', labelEn: 'Slightly Disagree' },
  { value: 4, label: '중립', labelEn: 'Neutral' },
  { value: 5, label: '약간 동의함', labelEn: 'Slightly Agree' },
  { value: 6, label: '동의함', labelEn: 'Agree' },
  { value: 7, label: '매우 동의함', labelEn: 'Strongly Agree' },
];

// ═══════════════════════════════════════════════════════════════
// SUB COMPONENTS
// ═══════════════════════════════════════════════════════════════

/**
 * 진행률 헤더 컴포넌트
 */
const ProgressHeader = ({ progress, answeredCount, totalCount }) => (
  <div className="sticky top-0 bg-slate-50/95 backdrop-blur-sm pt-4 pb-4 z-20 border-b border-slate-100">
    <div className="max-w-3xl mx-auto px-4">
      <div className="flex justify-between items-center mb-3">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-indigo-100 rounded-xl">
            <Brain className="w-5 h-5 text-indigo-600" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-800">애착 유형 검사</h2>
            <p className="text-xs text-slate-500">솔직하게 응답해주세요</p>
          </div>
        </div>
        <div className="text-right">
          <span className="text-2xl font-bold text-indigo-600">{Math.round(progress)}%</span>
          <p className="text-xs text-slate-500">{answeredCount}/{totalCount} 완료</p>
        </div>
      </div>
      
      {/* 진행률 바 */}
      <div className="w-full bg-slate-200 rounded-full h-2.5 overflow-hidden">
        <div
          className="bg-gradient-to-r from-indigo-500 to-purple-500 h-2.5 rounded-full transition-all duration-500 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  </div>
);

/**
 * 7점 척도 버튼 컴포넌트
 */
const ScaleButton = ({ option, isSelected, onSelect }) => {
  const { value } = option;
  
  // 버튼 크기 결정 (1,7 가장 큼 → 4 가장 작음)
  const getSizeClass = () => {
    switch (value) {
      case 1:
      case 7:
        return 'w-14 h-14 md:w-16 md:h-16';
      case 2:
      case 6:
        return 'w-11 h-11 md:w-12 md:h-12';
      case 3:
      case 5:
        return 'w-9 h-9 md:w-10 md:h-10';
      case 4:
        return 'w-7 h-7 md:w-8 md:h-8';
      default:
        return 'w-10 h-10';
    }
  };

  // 색상 결정 (Disagree: 보라, Neutral: 회색, Agree: 청록)
  const getColorClass = () => {
    if (value < 4) {
      // Disagree (보라색 계열)
      return isSelected
        ? 'bg-purple-500 border-purple-500 text-white shadow-lg shadow-purple-200'
        : 'border-2 border-purple-300 text-purple-600 hover:border-purple-400 hover:bg-purple-50';
    } else if (value > 4) {
      // Agree (청록색 계열)
      return isSelected
        ? 'bg-teal-500 border-teal-500 text-white shadow-lg shadow-teal-200'
        : 'border-2 border-teal-300 text-teal-600 hover:border-teal-400 hover:bg-teal-50';
    } else {
      // Neutral (회색)
      return isSelected
        ? 'bg-slate-400 border-slate-400 text-white shadow-lg shadow-slate-200'
        : 'border-2 border-slate-300 text-slate-500 hover:border-slate-400 hover:bg-slate-50';
    }
  };

  return (
    <button
      onClick={onSelect}
      className={`
        rounded-full transition-all duration-200 
        flex items-center justify-center font-medium
        ${getSizeClass()} 
        ${getColorClass()}
        ${isSelected ? 'transform scale-110' : 'hover:scale-105'}
      `}
      aria-label={option.label}
      title={option.label}
    >
      {/* 선택된 경우 체크 표시 (큰 버튼에만) */}
      {isSelected && (value === 1 || value === 7) && (
        <CheckCircle2 className="w-5 h-5" />
      )}
    </button>
  );
};

/**
 * 질문 카드 컴포넌트
 */
const QuestionCard = ({ question, questionIndex, selectedValue, onAnswer }) => {
  const cardRef = useRef(null);
  const isAnswered = selectedValue !== undefined;

  // 차원에 따른 아이콘 & 색상
  const getDimensionStyle = () => {
    if (question.dimension === 'anxiety') {
      return {
        icon: Heart,
        bgColor: 'bg-red-50',
        textColor: 'text-red-500',
        label: '불안 차원',
      };
    }
    return {
      icon: Brain,
      bgColor: 'bg-purple-50',
      textColor: 'text-purple-500',
      label: '회피 차원',
    };
  };

  const dimensionStyle = getDimensionStyle();
  const DimensionIcon = dimensionStyle.icon;

  return (
    <div 
      ref={cardRef}
      className={`
        bg-white rounded-3xl p-6 md:p-8 shadow-sm border-2 transition-all duration-300
        ${isAnswered 
          ? 'border-green-200 bg-green-50/30' 
          : 'border-slate-100 hover:border-indigo-100 hover:shadow-md'
        }
      `}
    >
      {/* 질문 헤더 */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <span className="flex items-center justify-center w-8 h-8 bg-indigo-100 text-indigo-600 rounded-full text-sm font-bold">
            {questionIndex + 1}
          </span>
          <div className={`flex items-center space-x-1 px-2 py-1 ${dimensionStyle.bgColor} rounded-full`}>
            <DimensionIcon className={`w-3 h-3 ${dimensionStyle.textColor}`} />
            <span className={`text-xs font-medium ${dimensionStyle.textColor}`}>
              {dimensionStyle.label}
            </span>
          </div>
        </div>
        {isAnswered && (
          <div className="flex items-center space-x-1 text-green-600">
            <CheckCircle2 className="w-5 h-5" />
            <span className="text-sm font-medium">완료</span>
          </div>
        )}
      </div>

      {/* 질문 텍스트 */}
      <h3 className="text-lg md:text-xl font-medium text-slate-700 leading-relaxed text-center mb-8 px-2">
        {question.text}
      </h3>

      {/* 7점 척도 */}
      <div className="flex flex-col items-center">
        {/* 라벨 (데스크톱) */}
        <div className="hidden md:flex justify-between w-full max-w-md mb-4 px-2">
          <span className="text-xs font-bold text-purple-600 uppercase tracking-wider">
            동의하지 않음
          </span>
          <span className="text-xs font-bold text-teal-600 uppercase tracking-wider">
            동의함
          </span>
        </div>

        {/* 버튼 그룹 */}
        <div className="flex items-center justify-center space-x-2 md:space-x-4">
          {SCALE_OPTIONS.map((option) => (
            <ScaleButton
              key={option.value}
              option={option}
              isSelected={selectedValue === option.value}
              onSelect={() => onAnswer(question.id, option.value)}
            />
          ))}
        </div>

        {/* 라벨 (모바일) */}
        <div className="flex md:hidden justify-between w-full mt-4 px-4">
          <span className="text-xs font-bold text-purple-600">동의 안함</span>
          <span className="text-xs font-bold text-slate-400">중립</span>
          <span className="text-xs font-bold text-teal-600">동의함</span>
        </div>

        {/* 선택된 값 표시 */}
        {selectedValue && (
          <div className="mt-4 text-center">
            <span className="text-sm text-slate-500">
              선택: <span className="font-medium text-slate-700">
                {SCALE_OPTIONS.find(o => o.value === selectedValue)?.label}
              </span>
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

/**
 * 하단 고정 버튼 컴포넌트
 */
const BottomActionBar = ({ canFinish, onFinish, remainingCount, onScrollTop }) => (
  <div className="fixed bottom-0 left-0 w-full bg-white/95 backdrop-blur-md border-t border-slate-200 p-4 z-30 shadow-2xl">
    <div className="max-w-3xl mx-auto flex items-center justify-between">
      {/* 스크롤 업 버튼 */}
      <button
        onClick={onScrollTop}
        className="p-3 bg-slate-100 rounded-full hover:bg-slate-200 transition-colors"
        aria-label="맨 위로"
      >
        <ChevronUp className="w-5 h-5 text-slate-600" />
      </button>

      {/* 남은 질문 표시 또는 완료 버튼 */}
      {canFinish ? (
        <button
          onClick={onFinish}
          className="flex-1 mx-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-4 px-8 rounded-full font-bold text-lg hover:from-indigo-700 hover:to-purple-700 transition-all transform hover:scale-[1.02] shadow-lg shadow-indigo-500/30 flex items-center justify-center space-x-2"
        >
          <span>결과 확인하기</span>
          <ArrowRight className="w-5 h-5" />
        </button>
      ) : (
        <div className="flex-1 mx-4 bg-slate-100 text-slate-500 py-4 px-8 rounded-full font-medium text-center flex items-center justify-center space-x-2">
          <AlertCircle className="w-5 h-5" />
          <span>{remainingCount}개 질문이 남았습니다</span>
        </div>
      )}

      {/* 진행률 미니 표시 */}
      <div className="hidden md:block text-right min-w-[60px]">
        <span className="text-sm text-slate-500">
          {36 - remainingCount}/36
        </span>
      </div>
    </div>
  </div>
);

// ═══════════════════════════════════════════════════════════════
// MAIN COMPONENT
// ═══════════════════════════════════════════════════════════════

export default function Test({ 
  questions, 
  answers, 
  onAnswer, 
  onFinish, 
  progress, 
  canFinish 
}) {
  const containerRef = useRef(null);
  const answeredCount = Object.keys(answers).length;
  const remainingCount = questions.length - answeredCount;

  // 맨 위로 스크롤
  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // 응답 시 다음 미응답 질문으로 자동 스크롤 (선택적)
  const handleAnswer = (questionId, value) => {
    onAnswer(questionId, value);
    
    // 다음 미응답 질문 찾기
    const currentIndex = questions.findIndex(q => q.id === questionId);
    const nextUnanswered = questions.find((q, idx) => 
      idx > currentIndex && answers[q.id] === undefined
    );

    // 자동 스크롤 (선택적 - UX에 따라 제거 가능)
    if (nextUnanswered) {
      setTimeout(() => {
        const nextElement = document.getElementById(`question-${nextUnanswered.id}`);
        if (nextElement) {
          nextElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }, 300);
    }
  };

  return (
    <div ref={containerRef} className="min-h-screen bg-slate-50 pb-32">
      {/* 진행률 헤더 */}
      <ProgressHeader 
        progress={progress} 
        answeredCount={answeredCount}
        totalCount={questions.length}
      />

      {/* 안내 메시지 */}
      <div className="max-w-3xl mx-auto px-4 py-6">
        <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-4 mb-6">
          <p className="text-sm text-indigo-700 text-center">
            💡 <strong>Tip:</strong> 각 문항에 대해 연인이나 가까운 관계를 떠올리며 응답해주세요. 
            정답은 없으니 첫 느낌대로 솔직하게 선택하세요.
          </p>
        </div>
      </div>

      {/* 질문 목록 */}
      <div className="max-w-3xl mx-auto px-4 space-y-6">
        {questions.map((question, index) => (
          <div key={question.id} id={`question-${question.id}`}>
            <QuestionCard
              question={question}
              questionIndex={index}
              selectedValue={answers[question.id]}
              onAnswer={handleAnswer}
            />
          </div>
        ))}
      </div>

      {/* 모든 질문 완료 시 축하 메시지 */}
      {canFinish && (
        <div className="max-w-3xl mx-auto px-4 py-8">
          <div className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-2xl p-6 text-center">
            <div className="text-4xl mb-3">🎉</div>
            <h3 className="text-xl font-bold text-green-800 mb-2">
              모든 질문에 응답하셨습니다!
            </h3>
            <p className="text-green-600 mb-4">
              아래 버튼을 눌러 당신의 애착 유형 결과를 확인하세요.
            </p>
            <button
              onClick={onFinish}
              className="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-8 py-3 rounded-full font-bold hover:from-green-600 hover:to-emerald-600 transition-all shadow-lg"
            >
              결과 확인하기 →
            </button>
          </div>
        </div>
      )}

      {/* 하단 고정 액션바 */}
      <BottomActionBar
        canFinish={canFinish}
        onFinish={onFinish}
        remainingCount={remainingCount}
        onScrollTop={handleScrollTop}
      />
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
// PROP TYPES (TypeScript 전환 시 참고)
// ═══════════════════════════════════════════════════════════════

/**
 * @typedef {Object} Question
 * @property {number} id - 질문 ID
 * @property {string} text - 질문 내용
 * @property {string} dimension - 'anxiety' | 'avoidance'
 * @property {string} subDimension - 하위 차원
 * @property {boolean} reverse - 역채점 여부
 */

/**
 * @typedef {Object} TestProps
 * @property {Question[]} questions - 질문 배열
 * @property {Object.<number, number>} answers - 응답 객체
 * @property {Function} onAnswer - 응답 핸들러
 * @property {Function} onFinish - 완료 핸들러
 * @property {number} progress - 진행률 (0-100)
 * @property {boolean} canFinish - 완료 가능 여부
 */
