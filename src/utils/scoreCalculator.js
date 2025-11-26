/**
 * ECR-R 점수 계산 유틸리티
 * 
 * @description 애착 테스트 응답을 분석하여 결과를 계산하는 순수 함수 모듈
 * @reference Fraley, R. C., Waller, N. G., & Brennan, K. A. (2000)
 * 
 * 이 파일은 UI와 완전히 분리된 순수 계산 로직만 포함합니다.
 */

import questions from '../data/questions';
import { 
  NORMS, 
  REVERSE_BASE, 
  NEUTRAL_SCORE,
  PERCENTILE_TABLE,
  LEVEL_THRESHOLDS,
  UI_CONSTANTS,
} from '../data/constants';
import { getResultByTypeKey } from '../data/resultInfo';

// ═══════════════════════════════════════════════════════════════
// INTERNAL HELPER FUNCTIONS (내부 헬퍼 함수)
// ═══════════════════════════════════════════════════════════════

/**
 * Z-Score를 기반으로 백분위 계산
 * @param {number} score - 평균 점수
 * @param {string} dimension - 'anxiety' | 'avoidance'
 * @returns {number} 백분위 (1-99)
 */
const calculatePercentile = (score, dimension) => {
  const norm = NORMS[dimension];
  const zScore = (score - norm.mean) / norm.sd;

  // PERCENTILE_TABLE에서 해당 Z-Score에 맞는 백분위 찾기
  for (const entry of PERCENTILE_TABLE) {
    if (zScore <= entry.zMax) {
      return entry.percentile;
    }
  }
  return 99;
};

/**
 * 특정 하위차원의 평균 점수 계산
 * @param {Object} processedAnswers - 역채점 처리된 응답 객체
 * @param {string} subDim - 하위차원 키
 * @returns {number} 해당 하위차원 평균 점수
 */
const calculateSubScore = (processedAnswers, subDim) => {
  const items = questions.filter(q => q.subDimension === subDim);
  if (items.length === 0) return 0;
  
  const sum = items.reduce((acc, q) => acc + processedAnswers[q.id], 0);
  return parseFloat((sum / items.length).toFixed(2));
};

/**
 * 점수를 수준(level)으로 변환
 * @param {number} score - 평균 점수
 * @returns {string} 'low' | 'medium' | 'high'
 */
const getLevel = (score) => {
  if (score < LEVEL_THRESHOLDS.low.max) return 'low';
  if (score < LEVEL_THRESHOLDS.medium.max) return 'medium';
  return 'high';
};

/**
 * 응답값에 역채점 처리 적용
 * @param {Object} answers - 원본 응답 객체 { questionId: value }
 * @returns {Object} 역채점 처리된 응답 객체
 */
const processAnswers = (answers) => {
  const processed = {};
  
  questions.forEach(q => {
    const rawAnswer = answers[q.id] || NEUTRAL_SCORE;
    processed[q.id] = q.reverse ? (REVERSE_BASE - rawAnswer) : rawAnswer;
  });
  
  return processed;
};

/**
 * 차원별 평균 점수 계산
 * @param {Object} processedAnswers - 역채점 처리된 응답
 * @param {string} dimension - 'anxiety' | 'avoidance'
 * @returns {number} 해당 차원의 평균 점수
 */
const calculateDimensionAverage = (processedAnswers, dimension) => {
  const scores = questions
    .filter(q => q.dimension === dimension)
    .map(q => processedAnswers[q.id]);
  
  const sum = scores.reduce((a, b) => a + b, 0);
  return parseFloat((sum / scores.length).toFixed(2));
};

/**
 * 모든 하위차원 점수 계산
 * @param {Object} processedAnswers - 역채점 처리된 응답
 * @returns {Object} 각 하위차원별 평균 점수
 */
const calculateAllSubDimensions = (processedAnswers) => {
  return {
    // Anxiety 하위차원
    fear_rejection: calculateSubScore(processedAnswers, 'fear_rejection'),
    fear_abandonment: calculateSubScore(processedAnswers, 'fear_abandonment'),
    reassurance: calculateSubScore(processedAnswers, 'reassurance'),
    hypervigilance: calculateSubScore(processedAnswers, 'hypervigilance'),
    availability: calculateSubScore(processedAnswers, 'availability'),
    preoccupation: calculateSubScore(processedAnswers, 'preoccupation'),
    anger: calculateSubScore(processedAnswers, 'anger'),
    // Avoidance 하위차원
    dependency: calculateSubScore(processedAnswers, 'dependency'),
    intimacy: calculateSubScore(processedAnswers, 'intimacy'),
    closeness: calculateSubScore(processedAnswers, 'closeness'),
    disclosure: calculateSubScore(processedAnswers, 'disclosure'),
    support_seeking: calculateSubScore(processedAnswers, 'support_seeking'),
  };
};

/**
 * 상위 N개 하위차원 추출
 * @param {Object} subDimensions - 하위차원 점수 객체
 * @param {number} n - 추출할 개수
 * @returns {Array} 상위 N개 하위차원 배열 [{ key, value }, ...]
 */
const getTopSubDimensions = (subDimensions, n = UI_CONSTANTS.TOP_SUB_DIMENSIONS) => {
  return Object.entries(subDimensions)
    .map(([key, value]) => ({ key, value }))
    .sort((a, b) => b.value - a.value)
    .slice(0, n);
};

// ═══════════════════════════════════════════════════════════════
// MAIN EXPORT FUNCTION
// ═══════════════════════════════════════════════════════════════

/**
 * ECR-R 테스트 결과 계산 메인 함수
 * 
 * @param {Object} answers - 사용자 응답 객체 { questionId: value (1-7) }
 * @param {Object} options - 추가 옵션
 * @param {string} options.name - 참여자 이름 (기본값: '참여자')
 * @returns {Object} 계산된 결과 객체
 * 
 * @example
 * const answers = { 1: 3, 2: 5, 3: 2, ... }; // 36개 응답
 * const results = calculateResults(answers, { name: '홍길동' });
 * 
 * @returns {Object} results
 * @returns {number} results.anxiety - 불안 차원 평균 (1-7)
 * @returns {number} results.avoidance - 회피 차원 평균 (1-7)
 * @returns {string} results.anxietyLevel - 불안 수준 ('low'|'medium'|'high')
 * @returns {string} results.avoidanceLevel - 회피 수준 ('low'|'medium'|'high')
 * @returns {number} results.anxietyPercentile - 불안 백분위 (1-99)
 * @returns {number} results.avoidancePercentile - 회피 백분위 (1-99)
 * @returns {string} results.typeKey - 유형 키 (예: 'low-low')
 * @returns {Object} results.attachmentType - 애착 유형 정보 객체
 * @returns {Object} results.subDimensions - 12개 하위차원 점수
 * @returns {Array} results.topThree - 상위 3개 하위차원
 * @returns {string} results.name - 참여자 이름
 */
const calculateResults = (answers, options = {}) => {
  const { name = '참여자' } = options;

  // Step 1: 역채점 처리
  const processedAnswers = processAnswers(answers);

  // Step 2: 주요 차원 평균 계산
  const anxietyAvg = calculateDimensionAverage(processedAnswers, 'anxiety');
  const avoidanceAvg = calculateDimensionAverage(processedAnswers, 'avoidance');

  // Step 3: 백분위 계산
  const anxietyPercentile = calculatePercentile(anxietyAvg, 'anxiety');
  const avoidancePercentile = calculatePercentile(avoidanceAvg, 'avoidance');

  // Step 4: 수준 분류 (low/medium/high)
  const anxietyLevel = getLevel(anxietyAvg);
  const avoidanceLevel = getLevel(avoidanceAvg);

  // Step 5: 애착 유형 결정
  const typeKey = `${anxietyLevel}-${avoidanceLevel}`;
  const attachmentTypeInfo = getResultByTypeKey(typeKey);
  
  // resultInfo.js에서 가져온 정보와 기존 형식 통합
  const attachmentType = {
    name: attachmentTypeInfo?.type || '알 수 없음',
    color: attachmentTypeInfo?.color || 'bg-gray-100 text-gray-800',
    emoji: attachmentTypeInfo?.emoji || '❓',
    summaryHook: attachmentTypeInfo?.summaryHook || '',
    purchaseLink: attachmentTypeInfo?.purchaseLink || '',
  };

  // Step 6: 하위차원 점수 계산
  const subDimensions = calculateAllSubDimensions(processedAnswers);

  // Step 7: 상위 3개 하위차원 추출
  const topThree = getTopSubDimensions(subDimensions, 3);

  // Step 8: 최종 결과 객체 반환
  return {
    // 주요 점수
    anxiety: anxietyAvg,
    avoidance: avoidanceAvg,
    
    // 수준 분류
    anxietyLevel,
    avoidanceLevel,
    
    // 백분위
    anxietyPercentile,
    avoidancePercentile,
    
    // 유형 정보
    typeKey,
    attachmentType,
    
    // 상세 분석
    subDimensions,
    topThree,
    
    // 메타 정보
    name,
    completedAt: new Date().toISOString(),
  };
};

export default calculateResults;

// ═══════════════════════════════════════════════════════════════
// ADDITIONAL EXPORTS (추가 유틸리티)
// ═══════════════════════════════════════════════════════════════

/**
 * 응답 완료 여부 확인
 * @param {Object} answers - 응답 객체
 * @returns {boolean} 모든 문항에 응답했는지 여부
 */
export const isAllQuestionsAnswered = (answers) => {
  return questions.every(q => answers[q.id] !== undefined);
};

/**
 * 진행률 계산
 * @param {Object} answers - 응답 객체
 * @returns {number} 진행률 (0-100)
 */
export const calculateProgress = (answers) => {
  const answeredCount = Object.keys(answers).length;
  return (answeredCount / questions.length) * 100;
};

/**
 * 특정 차원의 응답만 추출
 * @param {Object} answers - 전체 응답 객체
 * @param {string} dimension - 'anxiety' | 'avoidance'
 * @returns {Object} 해당 차원의 응답만 포함한 객체
 */
export const getAnswersByDimension = (answers, dimension) => {
  const dimensionQuestions = questions.filter(q => q.dimension === dimension);
  const filtered = {};
  
  dimensionQuestions.forEach(q => {
    if (answers[q.id] !== undefined) {
      filtered[q.id] = answers[q.id];
    }
  });
  
  return filtered;
};
