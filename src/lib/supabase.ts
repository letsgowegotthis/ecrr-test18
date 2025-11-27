/**
 * Supabase 클라이언트 설정
 *
 * @description
 * - 환경 변수에서 Supabase URL과 Anon Key를 가져와 클라이언트를 생성합니다
 * - 이 클라이언트를 사용하여 데이터베이스와 통신합니다
 *
 * @usage
 * import { supabase } from '@/src/lib/supabase'
 *
 * // 데이터 저장 예시:
 * const { data, error } = await supabase
 *   .from('test_results')
 *   .insert({ name: '홍길동', anxiety_score: 3.5, avoidance_score: 2.8 })
 */

import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || ''
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
