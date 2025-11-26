/**
 * ECR-R 애착 테스트 상수 정의
 * 
 * @description 테스트 진행 및 점수 계산에 필요한 모든 상수값
 * @reference Fraley, R. C., Waller, N. G., & Brennan, K. A. (2000)
 */

// ═══════════════════════════════════════════════════════════════
// SCALE CONFIGURATION (척도 설정)
// ═══════════════════════════════════════════════════════════════

/** 리커트 척도 최소값 */
export const MIN_SCORE = 1;

/** 리커트 척도 최대값 (7점 척도) */
export const MAX_SCORE = 7;

/** 역채점 시 사용하는 기준값 (MAX_SCORE + 1) */
export const REVERSE_BASE = 8;

/** 중립 응답값 (기본값) */
export const NEUTRAL_SCORE = 4;

/** 총 문항 수 */
export const TOTAL_QUESTIONS = 36;

/** 각 차원별 문항 수 */
export const QUESTIONS_PER_DIMENSION = 18;

// ═══════════════════════════════════════════════════════════════
// SCALE OPTIONS (응답 선택지)
// ═══════════════════════════════════════════════════════════════

export const SCALE_OPTIONS = [
  { value: 1, label: '전혀 동의하지 않음', labelEn: 'Strongly Disagree' },
  { value: 2, label: '동의하지 않음', labelEn: 'Disagree' },
  { value: 3, label: '약간 동의하지 않음', labelEn: 'Slightly Disagree' },
  { value: 4, label: '중립', labelEn: 'Neutral' },
  { value: 5, label: '약간 동의함', labelEn: 'Slightly Agree' },
  { value: 6, label: '동의함', labelEn: 'Agree' },
  { value: 7, label: '매우 동의함', labelEn: 'Strongly Agree' },
];

// ═══════════════════════════════════════════════════════════════
// NORMATIVE DATA (규준 데이터)
// 표준화 집단의 평균과 표준편차
// ═══════════════════════════════════════════════════════════════

export const NORMS = {
  anxiety: { 
    mean: 3.56, 
    sd: 1.12,
    description: '불안 차원 규준 (거부/버림받음 두려움)'
  },
  avoidance: { 
    mean: 3.38, 
    sd: 1.08,
    description: '회피 차원 규준 (친밀감/의존 불편함)'
  },
};

// ═══════════════════════════════════════════════════════════════
// LEVEL THRESHOLDS (수준 분류 기준)
// ═══════════════════════════════════════════════════════════════

export const LEVEL_THRESHOLDS = {
  low: { max: 2.5, label: 'low', labelKo: '낮음' },
  medium: { min: 2.5, max: 4.5, label: 'medium', labelKo: '중간' },
  high: { min: 4.5, label: 'high', labelKo: '높음' },
};

/**
 * 점수를 수준(level)으로 변환
 * @param {number} score - 평균 점수
 * @returns {string} 'low' | 'medium' | 'high'
 */
export const getLevel = (score) => {
  if (score < LEVEL_THRESHOLDS.low.max) return 'low';
  if (score < LEVEL_THRESHOLDS.medium.max) return 'medium';
  return 'high';
};

// ═══════════════════════════════════════════════════════════════
// SUB-DIMENSIONS (하위 차원)
// ═══════════════════════════════════════════════════════════════

export const SUB_DIMENSIONS = {
  // Anxiety 하위 차원
  anxiety: {
    fear_rejection: { label: '거부 두려움', labelEn: 'Fear of Rejection' },
    fear_abandonment: { label: '버림받음 두려움', labelEn: 'Fear of Abandonment' },
    reassurance: { label: '확인 욕구', labelEn: 'Reassurance Seeking' },
    hypervigilance: { label: '과잉경계', labelEn: 'Hypervigilance' },
    availability: { label: '가용성 걱정', labelEn: 'Availability Concern' },
    preoccupation: { label: '집착/몰두', labelEn: 'Preoccupation' },
    anger: { label: '분노 반응', labelEn: 'Anger Response' },
  },
  // Avoidance 하위 차원
  avoidance: {
    dependency: { label: '의존 불편', labelEn: 'Discomfort with Dependency' },
    intimacy: { label: '친밀감 불편', labelEn: 'Discomfort with Intimacy' },
    closeness: { label: '가까움 불편', labelEn: 'Discomfort with Closeness' },
    disclosure: { label: '자기개방 불편', labelEn: 'Discomfort with Disclosure' },
    support_seeking: { label: '도움요청 불편', labelEn: 'Discomfort with Support Seeking' },
  },
};

// ═══════════════════════════════════════════════════════════════
// PERCENTILE LOOKUP TABLE (백분위 변환표)
// Z-Score 기반 백분위 근사값
// ═══════════════════════════════════════════════════════════════

export const PERCENTILE_TABLE = [
  { zMax: -2.0, percentile: 2 },
  { zMax: -1.5, percentile: 7 },
  { zMax: -1.0, percentile: 16 },
  { zMax: -0.5, percentile: 31 },
  { zMax: 0.0, percentile: 50 },
  { zMax: 0.5, percentile: 69 },
  { zMax: 1.0, percentile: 84 },
  { zMax: 1.5, percentile: 93 },
  { zMax: 2.0, percentile: 98 },
  { zMax: Infinity, percentile: 99 },
];

// ═══════════════════════════════════════════════════════════════
// UI / UX CONSTANTS (UI/UX 상수)
// ═══════════════════════════════════════════════════════════════

export const UI_CONSTANTS = {
  /** 테스트 완료 후 표시할 샘플 페이지 수 */
  SAMPLE_PAGES_COUNT: 3,
  
  /** 전체 유료 가이드 페이지 수 */
  FULL_GUIDE_PAGES: 40,
  
  /** 애니메이션 지속 시간 (ms) */
  ANIMATION_DURATION: 1000,
  
  /** 결과 표시 시 상위 N개 하위차원 */
  TOP_SUB_DIMENSIONS: 3,
};

// ═══════════════════════════════════════════════════════════════
// COLORS (색상 팔레트)
// ═══════════════════════════════════════════════════════════════

export const COLORS = {
  anxiety: {
    primary: 'red-500',
    bg: 'red-50',
    light: 'red-100',
  },
  avoidance: {
    primary: 'purple-500',
    bg: 'purple-50',
    light: 'purple-100',
  },
  secure: {
    primary: 'green-800',
    bg: 'green-100',
  },
  warning: {
    primary: 'yellow-800',
    bg: 'yellow-100',
  },
  alert: {
    primary: 'orange-800',
    bg: 'orange-100',
  },
  danger: {
    primary: 'red-800',
    bg: 'red-100',
  },
};
