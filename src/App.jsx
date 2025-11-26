/**
 * ECR-R 애착 유형 테스트 - 메인 애플리케이션
 * * @description 상태 관리 및 화면 흐름 제어를 담당하는 최상위 컴포넌트
 * * 구조:
 * - 상태(State): currentStep, answers, results, basicInfo 등
 * - 핸들러(Handlers): onStartTest, handleAnswer, handleFinish 등
 * - 렌더링(Render): 단계별 컴포넌트 조건부 렌더링
 */

import React, { useState, useCallback } from 'react';

// ═══════════════════════════════════════════════════════════════
// DATA IMPORTS
// ═══════════════════════════════════════════════════════════════
// 파일 경로: ./data/
import questions from './data/questions';
import resultInfo, { getResultByTypeKey } from './data/resultInfo';
import { 
  MAX_SCORE, 
  SCALE_OPTIONS, 
  TOTAL_QUESTIONS,
  UI_CONSTANTS,
} from './data/constants';

// ═══════════════════════════════════════════════════════════════
// UTILS IMPORTS
// ═══════════════════════════════════════════════════════════════
// 파일 경로: ./utils/
import calculateResults, { 
  isAllQuestionsAnswered, 
  calculateProgress 
} from './utils/scoreCalculator';

// ═══════════════════════════════════════════════════════════════
// COMPONENT IMPORTS (모든 페이지 컴포넌트)
// ═══════════════════════════════════════════════════════════════
// 파일 경로: ./components/
import Intro from './components/Intro';
import Test from './components/Test';
import Result from './components/Result'; // ◀ Result 컴포넌트 import!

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
    // basicInfo 초기화는 선택 사항 (이메일 재수집을 위해 유지)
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
        if (!results) return null; // 결과가 없으면 아무것도 렌더링하지 않음
        
        // ◀ Result 컴포넌트를 렌더링하고 필요한 모든 props를 전달합니다.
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
      {/* PDFPreview나 다른 오버레이는 Result 컴포넌트 내부에서 처리될 예정 */}
    </div>
  );
}