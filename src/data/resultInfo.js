/**
 * ECR-R 기반 9가지 애착 유형 정보
 * 
 * @description 불안(Anxiety)과 회피(Avoidance) 수준에 따른 유형 분류
 * 
 * @classification
 * - Low (낮음): 평균 점수 < 2.5
 * - Medium (중간): 2.5 ≤ 평균 점수 < 4.5
 * - High (높음): 평균 점수 ≥ 4.5
 * 
 * @typeKey 형식: '{anxietyLevel}-{avoidanceLevel}'
 * 
 * @structure
 * - type: 유형 이름 (한국어)
 * - emoji: 대표 이모지
 * - summaryHook: 무료 결과 페이지용 요약 (Placeholder)
 * - purchaseLink: Gumroad 유료 가이드 링크 (Placeholder)
 */

const resultInfo = [
  // ═══════════════════════════════════════════════════════════════
  // LOW ANXIETY (낮은 불안) 그룹
  // ═══════════════════════════════════════════════════════════════
  {
    typeKey: 'low-low',
    type: '안정 애착형',
    emoji: '🟢',
    color: 'bg-green-100 text-green-800',
    summaryHook: '이곳에 MBTI처럼 길고 상세한 무료 요약 내용이 들어갑니다.',
    purchaseLink: '당신의 Gumroad 구매 URL',
  },
  {
    typeKey: 'low-medium',
    type: '경미한 회피형',
    emoji: '🟡',
    color: 'bg-yellow-100 text-yellow-800',
    summaryHook: '이곳에 MBTI처럼 길고 상세한 무료 요약 내용이 들어갑니다.',
    purchaseLink: '당신의 Gumroad 구매 URL',
  },
  {
    typeKey: 'low-high',
    type: '회피-거리두기형',
    emoji: '🟠',
    color: 'bg-orange-100 text-orange-800',
    summaryHook: '이곳에 MBTI처럼 길고 상세한 무료 요약 내용이 들어갑니다.',
    purchaseLink: '당신의 Gumroad 구매 URL',
  },

  // ═══════════════════════════════════════════════════════════════
  // MEDIUM ANXIETY (중간 불안) 그룹
  // ═══════════════════════════════════════════════════════════════
  {
    typeKey: 'medium-low',
    type: '경미한 불안형',
    emoji: '🟡',
    color: 'bg-yellow-100 text-yellow-800',
    summaryHook: '이곳에 MBTI처럼 길고 상세한 무료 요약 내용이 들어갑니다.',
    purchaseLink: '당신의 Gumroad 구매 URL',
  },
  {
    typeKey: 'medium-medium',
    type: '혼합형',
    emoji: '🟡',
    color: 'bg-yellow-100 text-yellow-800',
    summaryHook: '이곳에 MBTI처럼 길고 상세한 무료 요약 내용이 들어갑니다.',
    purchaseLink: '당신의 Gumroad 구매 URL',
  },
  {
    typeKey: 'medium-high',
    type: '복잡한 회피형',
    emoji: '🟠',
    color: 'bg-orange-100 text-orange-800',
    summaryHook: '이곳에 MBTI처럼 길고 상세한 무료 요약 내용이 들어갑니다.',
    purchaseLink: '당신의 Gumroad 구매 URL',
  },

  // ═══════════════════════════════════════════════════════════════
  // HIGH ANXIETY (높은 불안) 그룹
  // ═══════════════════════════════════════════════════════════════
  {
    typeKey: 'high-low',
    type: '불안-집착형',
    emoji: '🟠',
    color: 'bg-orange-100 text-orange-800',
    summaryHook: '이곳에 MBTI처럼 길고 상세한 무료 요약 내용이 들어갑니다.',
    purchaseLink: '당신의 Gumroad 구매 URL',
  },
  {
    typeKey: 'high-medium',
    type: '복잡한 불안형',
    emoji: '🟠',
    color: 'bg-orange-100 text-orange-800',
    summaryHook: '이곳에 MBTI처럼 길고 상세한 무료 요약 내용이 들어갑니다.',
    purchaseLink: '당신의 Gumroad 구매 URL',
  },
  {
    typeKey: 'high-high',
    type: '혼란 애착형',
    emoji: '🔴',
    color: 'bg-red-100 text-red-800',
    summaryHook: '이곳에 MBTI처럼 길고 상세한 무료 요약 내용이 들어갑니다.',
    purchaseLink: '당신의 Gumroad 구매 URL',
  },
];

// ═══════════════════════════════════════════════════════════════
// HELPER FUNCTIONS (유틸리티 함수)
// ═══════════════════════════════════════════════════════════════

/**
 * typeKey로 유형 정보 조회
 * @param {string} typeKey - '{anxietyLevel}-{avoidanceLevel}' 형식
 * @returns {Object|undefined} 해당 유형 정보 객체
 */
export const getResultByTypeKey = (typeKey) => {
  return resultInfo.find(info => info.typeKey === typeKey);
};

/**
 * 유형 이름으로 유형 정보 조회
 * @param {string} typeName - 한국어 유형 이름
 * @returns {Object|undefined} 해당 유형 정보 객체
 */
export const getResultByTypeName = (typeName) => {
  return resultInfo.find(info => info.type === typeName);
};

export default resultInfo;
