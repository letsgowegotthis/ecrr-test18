'use client'

/**
 * Intro.jsx - ECR-R 애착 유형 테스트 시작 화면
 * 
 * @description 사용자를 테스트로 유도하는 랜딩 페이지 컴포넌트
 * @props {Function} onStartTest - 테스트 시작 버튼 클릭 시 호출되는 함수
 * 
 * 디자인 시스템:
 * - Primary: Indigo (버튼, 강조)
 * - Secondary: Purple (그라데이션, 악센트)
 * - Neutral: Slate (텍스트, 배경)
 */

import React from 'react';
import { 
  Heart, 
  Brain, 
  BarChart3, 
  Sparkles, 
  Shield, 
  Clock, 
  ArrowRight,
  Microscope,
  Target,
  Users,
  CheckCircle2,
  Star
} from 'lucide-react';

// ═══════════════════════════════════════════════════════════════
// COMPONENT
// ═══════════════════════════════════════════════════════════════

export default function Intro({ onStartTest }) {
  
  // 핵심 혜택 데이터
  const benefits = [
    {
      icon: Brain,
      iconBg: 'bg-purple-100',
      iconColor: 'text-purple-600',
      title: '뇌과학적 이해',
      description: '편도체, 전전두엽 등 신경과학 연구에 기반한 애착 패턴 분석',
    },
    {
      icon: BarChart3,
      iconBg: 'bg-indigo-100',
      iconColor: 'text-indigo-600',
      title: '통계적 위치 분석',
      description: '표준화된 규준 데이터로 당신의 백분위 위치를 정확히 측정',
    },
    {
      icon: Target,
      iconBg: 'bg-emerald-100',
      iconColor: 'text-emerald-600',
      title: '9가지 유형 정밀 진단',
      description: '불안-회피 2차원 모델 기반의 세분화된 유형 분류 시스템',
    },
  ];

  // 신뢰 지표 데이터
  const trustIndicators = [
    { icon: Users, value: '15,000+', label: '테스트 완료' },
    { icon: Star, value: '4.9/5.0', label: '평균 평점' },
    { icon: Shield, value: 'ECR-R', label: '공인 검사 도구' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50/30 to-purple-50/30">
      
      {/* ─────────────────────────────────────────────────────────── */}
      {/* HERO SECTION */}
      {/* ─────────────────────────────────────────────────────────── */}
      <div className="relative overflow-hidden">
        {/* 배경 장식 원형 */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse" />
        <div className="absolute top-20 right-1/4 w-80 h-80 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse" style={{ animationDelay: '1s' }} />
        
        <div className="relative max-w-5xl mx-auto px-4 py-16 md:py-24">
          
          {/* 상단 배지 */}
          <div className="flex justify-center mb-8">
            <div className="inline-flex items-center space-x-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-sm border border-indigo-100">
              <Microscope className="w-4 h-4 text-indigo-600" />
              <span className="text-sm font-medium text-indigo-700">
                Fraley et al. (2000) ECR-R 공식 기반
              </span>
            </div>
          </div>

          {/* 메인 헤드라인 */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-800 leading-tight mb-6">
              당신의{' '}
              <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                관계 코드
              </span>
              를 해독하세요
            </h1>
            <p className="text-xl md:text-2xl text-slate-600 font-medium mb-4">
              과학 기반 ECR-R 애착 유형 테스트
            </p>
            <p className="text-lg text-slate-500 max-w-2xl mx-auto leading-relaxed">
              36개의 질문을 통해 당신의 연애 패턴, 관계 불안, 친밀감 회피 수준을 
              <br className="hidden md:block" />
              심리학적으로 분석하고 맞춤형 솔루션을 제공합니다.
            </p>
          </div>

          {/* 아이콘 일러스트 */}
          <div className="flex justify-center items-center space-x-6 mb-12">
            <div className="p-4 bg-red-100 rounded-2xl shadow-lg shadow-red-100/50 transform hover:scale-110 transition-transform">
              <Heart className="w-8 h-8 text-red-500" />
            </div>
            <div className="text-3xl text-slate-300">+</div>
            <div className="p-4 bg-purple-100 rounded-2xl shadow-lg shadow-purple-100/50 transform hover:scale-110 transition-transform">
              <Brain className="w-8 h-8 text-purple-500" />
            </div>
            <div className="text-3xl text-slate-300">=</div>
            <div className="p-4 bg-indigo-100 rounded-2xl shadow-lg shadow-indigo-100/50 transform hover:scale-110 transition-transform">
              <Sparkles className="w-8 h-8 text-indigo-500" />
            </div>
          </div>

          {/* CTA 버튼 */}
          <div className="flex flex-col items-center space-y-4 mb-8">
            <button
              onClick={onStartTest}
              className="group relative bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-10 py-5 rounded-full font-bold text-lg shadow-xl shadow-indigo-500/30 hover:shadow-2xl hover:shadow-indigo-500/40 transform hover:-translate-y-1 transition-all duration-300"
            >
              <span className="flex items-center space-x-3">
                <Clock className="w-5 h-5" />
                <span>5분 무료 테스트 시작하기</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
            </button>
            <p className="text-sm text-slate-500 flex items-center space-x-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              <span>회원가입 없이 바로 시작 • 결과 즉시 확인</span>
            </p>
          </div>

          {/* 신뢰 지표 */}
          <div className="flex justify-center items-center space-x-8 md:space-x-12">
            {trustIndicators.map((item, index) => (
              <div key={index} className="text-center">
                <div className="flex items-center justify-center space-x-1 mb-1">
                  <item.icon className="w-4 h-4 text-indigo-500" />
                  <span className="text-xl font-bold text-slate-800">{item.value}</span>
                </div>
                <span className="text-xs text-slate-500">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────── */}
      {/* BENEFITS SECTION */}
      {/* ─────────────────────────────────────────────────────────── */}
      <div className="max-w-5xl mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
            왜 ECR-R 테스트인가요?
          </h2>
          <p className="text-slate-600 max-w-xl mx-auto">
            전 세계 심리학자들이 가장 신뢰하는 성인 애착 측정 도구
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {benefits.map((benefit, index) => (
            <div 
              key={index}
              className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100 hover:shadow-lg hover:border-indigo-100 transition-all duration-300 group"
            >
              <div className={`inline-flex p-4 ${benefit.iconBg} rounded-2xl mb-6 group-hover:scale-110 transition-transform`}>
                <benefit.icon className={`w-7 h-7 ${benefit.iconColor}`} />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-3">
                {benefit.title}
              </h3>
              <p className="text-slate-600 leading-relaxed">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────── */}
      {/* WHAT YOU'LL DISCOVER SECTION */}
      {/* ─────────────────────────────────────────────────────────── */}
      <div className="max-w-5xl mx-auto px-4 py-16">
        <div className="bg-gradient-to-br from-indigo-900 via-indigo-800 to-purple-900 rounded-3xl p-8 md:p-12 text-white relative overflow-hidden">
          {/* 배경 장식 */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />
          
          <div className="relative z-10">
            <div className="text-center mb-10">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">
                테스트 후 알게 되는 것들
              </h2>
              <p className="text-indigo-200">
                5분 투자로 평생의 관계 인사이트를 얻으세요
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {[
                { emoji: '📊', text: '불안 & 회피 점수의 정확한 백분위 위치' },
                { emoji: '🧬', text: '9가지 유형 중 나의 애착 스타일 진단' },
                { emoji: '🧠', text: '내 뇌가 친밀한 관계에서 반응하는 방식' },
                { emoji: '💡', text: '관계 개선을 위한 맞춤형 솔루션 제안' },
              ].map((item, index) => (
                <div 
                  key={index}
                  className="flex items-center space-x-4 bg-white/10 backdrop-blur-sm rounded-2xl p-5"
                >
                  <span className="text-2xl">{item.emoji}</span>
                  <span className="text-white/90">{item.text}</span>
                </div>
              ))}
            </div>

            <div className="text-center mt-10">
              <button
                onClick={onStartTest}
                className="bg-white text-indigo-900 px-10 py-4 rounded-full font-bold text-lg hover:bg-indigo-50 transform hover:-translate-y-1 transition-all duration-300 shadow-xl"
              >
                지금 바로 시작하기
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────── */}
      {/* FOOTER */}
      {/* ─────────────────────────────────────────────────────────── */}
      <div className="text-center py-12 border-t border-slate-200">
        <p className="text-sm text-slate-400 mb-2">
          본 테스트는 ECR-R (Experiences in Close Relationships - Revised)에 기반합니다.
        </p>
        <p className="text-xs text-slate-400">
          © 2024 Attachment Test. Based on Fraley, Waller, & Brennan (2000).
        </p>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
// PROP TYPES (TypeScript 전환 시 참고)
// ═══════════════════════════════════════════════════════════════

/**
 * @typedef {Object} IntroProps
 * @property {Function} onStartTest - 테스트 시작 함수
 */
