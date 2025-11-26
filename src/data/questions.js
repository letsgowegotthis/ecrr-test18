/**
 * ECR-R (Experiences in Close Relationships - Revised) 36문항
 * 
 * @description 성인 애착 유형 측정을 위한 표준화된 심리 검사 도구
 * @reference Fraley, R. C., Waller, N. G., & Brennan, K. A. (2000)
 * 
 * @structure
 * - id: 문항 번호 (1-36)
 * - text: 한국어 문항 내용
 * - dimension: 주요 차원 ('anxiety' | 'avoidance')
 * - subDimension: 하위 차원
 * - reverse: 역채점 여부 (true면 8-응답값으로 변환)
 * 
 * @dimensions
 * Anxiety (1-18번): 거부/버림받음에 대한 두려움
 * Avoidance (19-36번): 친밀감과 의존에 대한 불편함
 */

const questions = [
  // ═══════════════════════════════════════════════════════════════
  // ANXIETY DIMENSION (불안 차원) - 18문항
  // 거부와 버림받음에 대한 두려움, 관계에 대한 걱정 측정
  // ═══════════════════════════════════════════════════════════════
  
  { id: 1, text: "나는 파트너가 나를 정말로 사랑하지 않을까봐 걱정한다", dimension: "anxiety", subDimension: "fear_rejection", reverse: false },
  { id: 2, text: "나는 파트너가 나를 버릴까봐 자주 걱정한다", dimension: "anxiety", subDimension: "fear_abandonment", reverse: false },
  { id: 3, text: "나는 파트너가 나만큼 나를 사랑하지 않을까봐 걱정한다", dimension: "anxiety", subDimension: "fear_rejection", reverse: false },
  { id: 4, text: "나는 내가 혼자 남겨질까봐 자주 걱정한다", dimension: "anxiety", subDimension: "fear_abandonment", reverse: false },
  { id: 5, text: "나는 누군가가 나와 가까워지려 하면 긴장한다", dimension: "anxiety", subDimension: "hypervigilance", reverse: false },
  { id: 6, text: "나는 파트너가 나를 위해 여기 있어주지 않을까봐 걱정한다", dimension: "anxiety", subDimension: "availability", reverse: false },
  { id: 7, text: "나는 파트너가 나에게 진정으로 관심이 있는지 궁금해한다", dimension: "anxiety", subDimension: "reassurance", reverse: false },
  { id: 8, text: "나는 파트너가 내가 원하는 만큼 나와 가까워지고 싶어하지 않을까봐 걱정한다", dimension: "anxiety", subDimension: "fear_rejection", reverse: false },
  { id: 9, text: "나는 파트너에 대해 걱정하는 데 거의 시간을 쓰지 않는다", dimension: "anxiety", subDimension: "preoccupation", reverse: true },
  { id: 10, text: "나는 내가 가치 있는 사람이라고 느끼지 못하면 파트너에게 화가 난다", dimension: "anxiety", subDimension: "anger", reverse: false },
  { id: 11, text: "나는 파트너와의 관계에 대해 걱정하지 않는다", dimension: "anxiety", subDimension: "preoccupation", reverse: true },
  { id: 12, text: "나는 파트너가 나와 함께 있는 것만큼 행복하지 않을까봐 걱정한다", dimension: "anxiety", subDimension: "fear_rejection", reverse: false },
  { id: 13, text: "파트너가 나를 정말로 사랑한다는 것을 확신하지 못하면 불안하다", dimension: "anxiety", subDimension: "reassurance", reverse: false },
  { id: 14, text: "나는 사람들이 나를 떠날까봐 걱정한다", dimension: "anxiety", subDimension: "fear_abandonment", reverse: false },
  { id: 15, text: "나는 파트너가 다른 사람만큼 나를 아끼지 않을까봐 걱정한다", dimension: "anxiety", subDimension: "fear_rejection", reverse: false },
  { id: 16, text: "나는 파트너가 나와 함께 있고 싶어하지 않을까봐 종종 걱정한다", dimension: "anxiety", subDimension: "availability", reverse: false },
  { id: 17, text: "파트너가 나를 알게 되면 내가 정말로 어떤 사람인지 좋아하지 않을까봐 걱정한다", dimension: "anxiety", subDimension: "fear_rejection", reverse: false },
  { id: 18, text: "나는 누군가에게 버림받을까봐 두렵다", dimension: "anxiety", subDimension: "fear_abandonment", reverse: false },

  // ═══════════════════════════════════════════════════════════════
  // AVOIDANCE DIMENSION (회피 차원) - 18문항
  // 친밀감, 의존, 자기개방에 대한 불편함 측정
  // ═══════════════════════════════════════════════════════════════
  
  { id: 19, text: "나는 파트너에게 의지하는 것을 선호한다", dimension: "avoidance", subDimension: "dependency", reverse: true },
  { id: 20, text: "나는 다른 사람들에게 마음을 여는 것이 매우 편하다", dimension: "avoidance", subDimension: "intimacy", reverse: true },
  { id: 21, text: "나는 파트너에게 의지하는 것이 편하다", dimension: "avoidance", subDimension: "dependency", reverse: true },
  { id: 22, text: "나는 파트너와 매우 가까워지는 것이 쉽다고 느낀다", dimension: "avoidance", subDimension: "closeness", reverse: true },
  { id: 23, text: "나는 파트너에게 의지하기 편하지 않다", dimension: "avoidance", subDimension: "dependency", reverse: false },
  { id: 24, text: "파트너가 나에게 너무 가까워지려고 하면 불편하다", dimension: "avoidance", subDimension: "closeness", reverse: false },
  { id: 25, text: "나는 파트너에게 모든 것을 말하는 것이 쉽다고 느낀다", dimension: "avoidance", subDimension: "disclosure", reverse: true },
  { id: 26, text: "나는 필요할 때 파트너에게 의지하는 것이 괜찮다", dimension: "avoidance", subDimension: "dependency", reverse: true },
  { id: 27, text: "나는 파트너에게 나의 생각과 감정을 말하는 것이 도움이 된다", dimension: "avoidance", subDimension: "disclosure", reverse: true },
  { id: 28, text: "나는 파트너에게 도움이나 지원을 요청하는 것이 편하다", dimension: "avoidance", subDimension: "support_seeking", reverse: true },
  { id: 29, text: "파트너와 가까워지는 것이 나를 불편하게 만든다", dimension: "avoidance", subDimension: "closeness", reverse: false },
  { id: 30, text: "나는 파트너에게 내 내면의 생각과 감정을 보여주는 것이 편하다", dimension: "avoidance", subDimension: "disclosure", reverse: true },
  { id: 31, text: "나는 파트너에게 의존할 수 있다는 것이 좋다", dimension: "avoidance", subDimension: "dependency", reverse: true },
  { id: 32, text: "나는 다른 사람들과 가까워지는 것이 상대적으로 쉽다고 느낀다", dimension: "avoidance", subDimension: "intimacy", reverse: true },
  { id: 33, text: "나는 파트너에게 의지하는 것이 편하지 않다", dimension: "avoidance", subDimension: "dependency", reverse: false },
  { id: 34, text: "나는 파트너에게 문제나 걱정을 이야기하는 것을 선호하지 않는다", dimension: "avoidance", subDimension: "disclosure", reverse: false },
  { id: 35, text: "나는 사람들에게 의존할 때 편안함을 느낀다", dimension: "avoidance", subDimension: "dependency", reverse: true },
  { id: 36, text: "나는 파트너에게 도움을 요청하는 것이 쉽다고 느끼지 않는다", dimension: "avoidance", subDimension: "support_seeking", reverse: false },
];

export default questions;
