'use client'

/**
 * ECR-R 애착 유형 테스트 - 메인 페이지
 * Next.js App Router 버전
 */

import React, { useState, useCallback } from 'react';

// ═══════════════════════════════════════════════════════════════
// DATA IMPORTS
// ═══════════════════════════════════════════════════════════════
import questions from '@/src/data/questions';
import resultInfo, { getResultByTypeKey } from '@/src/data/resultInfo';
import {
  MAX_SCORE,
  SCALE_OPTIONS,
  TOTAL_QUESTIONS,
  UI_CONSTANTS,
} from '@/src/data/constants';

// ═══════════════════════════════════════════════════════════════
// UTILS IMPORTS
// ═══════════════════════════════════════════════════════════════
import calculateResults, {
  isAllQuestionsAnswered,
  calculateProgress
} from '@/src/utils/scoreCalculator';

// ═══════════════════════════════════════════════════════════════
// COMPONENT IMPORTS
// ═══════════════════════════════════════════════════════════════
import Intro from '@/src/components/Intro';
import Test from '@/src/components/Test';
import Result from '@/src/components/Result';

// ═══════════════════════════════════════════════════════════════
// MAIN COMPONENT
// ═══════════════════════════════════════════════════════════════

export default function AttachmentTestECRR() {
  // 1. 상태 관리 (State)
  const [currentStep, setCurrentStep] = useState('intro'); // intro | test | results
  const [answers, setAnswers] = useState({}); // 응답 { questionId: value }
  const [basicInfo, setBasicInfo] = useState({ name: '참여자', email: '' }); // 기본 정보 (수익화 기반)
  const [results, setResults] = useState(null); // 최종 계산 결과
  const [showPDFPreview, setShowPDFPreview] = useState(false); // PDF 미리보기 상태
  const [showShareMenu, setShowShareMenu] = useState(false); // 공유 메뉴 상태

  // 2. 헬퍼 변수
  const allQuestionsAnswered = Object.keys(answers).length === TOTAL_QUESTIONS;
  const progress = calculateProgress(answers);
  const currentQuestionCount = Object.keys(answers).length;

  // 3. 핸들러 함수 (Handlers)

  // 테스트 시작
  const onStartTest = useCallback(() => {
    setCurrentStep('test');
    setAnswers({});
    setResults(null);
  }, []);

  // 질문 응답 저장
  const handleAnswer = useCallback((questionId, value) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: value,
    }));
  }, []);

  // 결과 계산 및 화면 전환
  const handleFinish = useCallback(() => {
    if (!allQuestionsAnswered) return;

    // scoreCalculator.js를 사용하여 결과 계산
    const calculatedResults = calculateResults(answers, {
      name: basicInfo.name || '참여자',
    });

    setResults(calculatedResults);
    setCurrentStep('results');
  }, [answers, basicInfo, allQuestionsAnswered]);

  // 테스트 재시작
  const handleRestart = useCallback(() => {
    setCurrentStep('intro');
    setAnswers({});
    setResults(null);
    setShowPDFPreview(false);
    setShowShareMenu(false);
  }, []);

  // PDF 미리보기 토글
  const handleShowPDF = useCallback(() => {
    setShowPDFPreview(prev => !prev);
  }, []);

  // 공유 메뉴 토글
  const handleToggleShare = useCallback(() => {
    setShowShareMenu(prev => !prev);
  }, []);


  // 4. 현재 단계 렌더링 (화면 제어 로직)
  const renderCurrentStep = () => {
    switch (currentStep) {
      case 'intro':
        return (
          <Intro
            onStartTest={onStartTest}
            basicInfo={basicInfo}
            setBasicInfo={setBasicInfo}
          />
        );

      case 'test':
        return (
          <Test
            questions={questions}
            answers={answers}
            onAnswer={handleAnswer}
            onFinish={handleFinish}
            progress={progress}
            canFinish={allQuestionsAnswered}
          />
        );

      case 'results':
        if (!results) return null;

        return (
          <Result
            results={results}
            onRestart={handleRestart}
            onShowPDF={handleShowPDF}
            showPDFPreview={showPDFPreview}
            showShareMenu={showShareMenu}
            onToggleShare={handleToggleShare}
          />
        );

      default:
        return null;
    }
  };

  return (
    <div className="font-sans antialiased bg-slate-50 min-h-screen">
      {renderCurrentStep()}
    </div>
  );
}
