'use client'

/**
 * Result.jsx - ECR-R 테스트 결과 페이지
 *
 * @description 사용자의 애착 유형 결과를 시각화하고 유료 리포트 구매를 유도하는 페이지
 *
 * @props
 * - results: 계산된 결과 객체
 * - onRestart: 테스트 재시작 함수
 * - onShowPDF: PDF 미리보기 토글 함수
 * - showPDFPreview: PDF 미리보기 표시 여부
 * - showShareMenu: 공유 메뉴 표시 여부
 * - onToggleShare: 공유 메뉴 토글 함수
 *
 * 디자인 시스템: Indigo/Purple 계열, 전문적이고 모던한 UI
 */

import React, { useState } from 'react';
import { 
  RadarChart, 
  PolarGrid, 
  PolarAngleAxis, 
  Radar, 
  ResponsiveContainer, 
  Tooltip,
  PolarRadiusAxis
} from 'recharts';
import { 
  Heart, 
  Brain, 
  BarChart3, 
  ArrowRight, 
  RefreshCw, 
  Share2, 
  Star, 
  CheckCircle2, 
  Download,
  X,
  Copy,
  ExternalLink,
  Sparkles,
  Target,
  TrendingUp,
  Award,
  BookOpen,
  Shield,
  Zap
} from 'lucide-react';

// ═══════════════════════════════════════════════════════════════
// SUB-DIMENSION INFO (하위 차원 정보)
// ═══════════════════════════════════════════════════════════════

const SUB_DIMENSION_INFO = {
  fear_rejection: { name: '거부 민감성', emoji: '😰', desc: '거부당할까봐 하는 두려움' },
  fear_abandonment: { name: '버림받음 두려움', emoji: '😢', desc: '홀로 남겨질 불안' },
  reassurance: { name: '확인 추구', emoji: '🔍', desc: '사랑 확인이 필요함' },
  hypervigilance: { name: '과민 경계', emoji: '👀', desc: '상대방 신호에 과민' },
  availability: { name: '가용성 걱정', emoji: '📱', desc: '상대가 곁에 없을까봐' },
  preoccupation: { name: '집착적 사고', emoji: '💭', desc: '관계에 몰두함' },
  anger: { name: '관계 내 분노', emoji: '😤', desc: '가치를 느끼지 못할 때 화' },
  dependency: { name: '의존 회피', emoji: '🚶', desc: '의지하기 불편함' },
  intimacy: { name: '친밀감 회피', emoji: '🧊', desc: '가까워지기 어려움' },
  closeness: { name: '거리두기', emoji: '↔️', desc: '가까워지면 불편함' },
  disclosure: { name: '자기개방 회피', emoji: '🔒', desc: '속마음 드러내기 어려움' },
  support_seeking: { name: '도움 요청 회피', emoji: '💪', desc: '지원 받기 불편함' },
};

// ═══════════════════════════════════════════════════════════════
// SUB COMPONENTS
// ═══════════════════════════════════════════════════════════════

/**
 * 공유 메뉴 모달
 */
const ShareMenu = ({ isOpen, onClose, results }) => {
  if (!isOpen) return null;

  const shareUrl = typeof window !== 'undefined' ? window.location.href : '';
  const shareText = `나의 애착 유형은 "${results.attachmentType.name}"! 당신도 ECR-R 테스트로 확인해보세요.`;

  const handleShare = (platform) => {
    const urls = {
      twitter: `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`,
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`,
    };

    if (platform === 'copy') {
      navigator.clipboard.writeText(shareUrl);
      alert('링크가 복사되었습니다!');
      onClose();
    } else if (platform === 'kakao') {
      alert('카카오톡 공유 기능은 준비 중입니다!');
    } else {
      window.open(urls[platform], '_blank', 'width=600,height=400');
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 animate-fadeIn">
      <div className="bg-white rounded-3xl shadow-2xl max-w-sm w-full p-6">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-bold text-slate-800">결과 공유하기</h3>
          <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
            <X className="w-5 h-5 text-slate-500" />
          </button>
        </div>

        <div className="space-y-3">
          <button
            onClick={() => handleShare('kakao')}
            className="w-full flex items-center space-x-3 p-4 bg-yellow-400 hover:bg-yellow-500 rounded-2xl transition-all"
          >
            <span className="text-2xl">💬</span>
            <span className="font-semibold text-yellow-900">카카오톡으로 공유</span>
          </button>

          <button
            onClick={() => handleShare('twitter')}
            className="w-full flex items-center space-x-3 p-4 bg-sky-500 hover:bg-sky-600 text-white rounded-2xl transition-all"
          >
            <span className="text-2xl">🐦</span>
            <span className="font-semibold">트위터로 공유</span>
          </button>

          <button
            onClick={() => handleShare('facebook')}
            className="w-full flex items-center space-x-3 p-4 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl transition-all"
          >
            <span className="text-2xl">📘</span>
            <span className="font-semibold">페이스북으로 공유</span>
          </button>

          <button
            onClick={() => handleShare('copy')}
            className="w-full flex items-center space-x-3 p-4 bg-slate-100 hover:bg-slate-200 rounded-2xl transition-all"
          >
            <Copy className="w-6 h-6 text-slate-600" />
            <span className="font-semibold text-slate-700">링크 복사</span>
          </button>
        </div>

        <p className="text-xs text-slate-400 text-center mt-6">
          친구들과 함께 테스트해보세요! 🎉
        </p>
      </div>
    </div>
  );
};

/**
 * PDF 미리보기 모달
 */
const PDFPreviewModal = ({ isOpen, onClose, results }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* 헤더 */}
        <div className="sticky top-0 bg-white border-b border-slate-100 p-4 flex justify-between items-center z-10">
          <div className="flex items-center space-x-2">
            <span className="animate-pulse">✨</span>
            <span className="font-bold text-purple-600">무료 미리보기</span>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full">
            <X className="w-5 h-5 text-slate-500" />
          </button>
        </div>

        {/* 샘플 페이지 */}
        <div className="p-6 space-y-6">
          {/* 표지 */}
          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-8 border-2 border-purple-200 text-center">
            <div className="text-6xl mb-4">{results.attachmentType.emoji}</div>
            <div className="inline-block bg-purple-600 text-white px-4 py-1 rounded-full text-sm font-semibold mb-4">
              ECR-R 36문항 완전판
            </div>
            <h2 className="text-3xl font-bold text-slate-800 mb-2">
              {results.attachmentType.name}
            </h2>
            <p className="text-xl text-purple-600 font-medium mb-6">맞춤 분석 리포트</p>
            <p className="text-lg text-slate-600">{results.name}님만을 위한 40페이지 완전 분석</p>
          </div>

          {/* 포함 내용 */}
          <div className="bg-slate-50 rounded-2xl p-6">
            <h3 className="font-bold text-slate-800 mb-4">📖 리포트에 포함된 내용</h3>
            <div className="grid grid-cols-2 gap-3 text-sm">
              {[
                '12개 하위차원 정밀 분석',
                '뇌과학 기반 과학적 해석',
                '실전 도구 20개',
                '맞춤형 대화 스크립트',
                '21일 변화 플랜',
                '관계 유형별 궁합 분석',
              ].map((item, i) => (
                <div key={i} className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-green-500" />
                  <span className="text-slate-600">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="text-center">
            <p className="text-sm text-slate-500 mb-4">
              전체 40페이지 중 <strong className="text-purple-600">7.5%</strong>를 미리보기로 제공합니다
            </p>
            <a
              href={results.attachmentType.purchaseLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-4 rounded-full font-bold hover:from-purple-700 hover:to-pink-700 transition-all shadow-lg"
            >
              <Download className="w-5 h-5" />
              <span>전체 리포트 구매하기</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * 점수 카드 컴포넌트
 */
const ScoreCard = ({ title, score, level, percentile, icon: Icon, color, bgColor }) => {
  const getLevelText = (lvl) => {
    switch(lvl) {
      case 'low': return '낮음';
      case 'medium': return '중간';
      case 'high': return '높음';
      default: return lvl;
    }
  };

  const getLevelDescription = (dimension, lvl) => {
    if (dimension === 'anxiety') {
      if (lvl === 'low') return '관계에서 안정감을 느끼며, 거부에 대한 두려움이 적습니다.';
      if (lvl === 'medium') return '때때로 불안을 느끼지만, 대체로 관계를 신뢰합니다.';
      return '거부와 버림받음에 대한 걱정이 자주 발생합니다.';
    } else {
      if (lvl === 'low') return '친밀함과 의존을 편안하게 느끼며 개방적입니다.';
      if (lvl === 'medium') return '상황에 따라 친밀감을 조절하며 균형을 찾습니다.';
      return '깊은 친밀감에 불편함을 느끼고 거리를 유지합니다.';
    }
  };

  return (
    <div className="bg-white rounded-3xl shadow-sm p-6 md:p-8 border border-slate-100">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className={`p-3 ${bgColor} rounded-2xl`}>
            <Icon className={`w-6 h-6 ${color}`} />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-800">{title}</h3>
            <p className="text-xs text-slate-400 uppercase tracking-wider font-medium">
              {title === '불안 차원' ? 'Anxiety' : 'Avoidance'}
            </p>
          </div>
        </div>
        <div className="text-right">
          <span className="text-3xl font-bold text-slate-800">{score}</span>
          <span className="text-lg text-slate-400">/7</span>
        </div>
      </div>

      {/* 프로그레스 바 */}
      <div className="w-full bg-slate-100 rounded-full h-3 mb-4 overflow-hidden">
        <div 
          className={`h-3 rounded-full transition-all duration-1000 ease-out ${
            title === '불안 차원' ? 'bg-red-500' : 'bg-purple-500'
          }`}
          style={{ width: `${(score / 7) * 100}%` }}
        />
      </div>

      {/* 수준 & 백분위 */}
      <div className="flex items-center justify-between mb-4">
        <span className={`px-3 py-1 rounded-full text-sm font-medium ${
          level === 'low' ? 'bg-green-100 text-green-700' :
          level === 'medium' ? 'bg-yellow-100 text-yellow-700' :
          'bg-red-100 text-red-700'
        }`}>
          {getLevelText(level)}
        </span>
        <span className="text-sm text-slate-500">
          상위 <strong className={color}>{100 - percentile}%</strong>
        </span>
      </div>

      {/* 설명 */}
      <p className="text-sm text-slate-600 leading-relaxed bg-slate-50 p-4 rounded-xl">
        {getLevelDescription(title === '불안 차원' ? 'anxiety' : 'avoidance', level)}
      </p>
    </div>
  );
};

/**
 * 레이더 차트 컴포넌트
 */
const AttachmentRadarChart = ({ results }) => {
  // 주요 하위 차원 데이터 (상위 6개)
  const chartData = Object.entries(results.subDimensions)
    .map(([key, value]) => ({
      dimension: SUB_DIMENSION_INFO[key]?.name || key,
      score: value,
      fullMark: 7,
    }))
    .slice(0, 6);

  return (
    <div className="bg-white rounded-3xl shadow-sm p-6 md:p-8 border border-slate-100">
      <div className="flex items-center space-x-3 mb-6">
        <div className="p-3 bg-indigo-100 rounded-2xl">
          <BarChart3 className="w-6 h-6 text-indigo-600" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-slate-800">하위 차원 분석</h3>
          <p className="text-xs text-slate-400">Sub-Dimension Analysis</p>
        </div>
      </div>

      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart data={chartData}>
            <PolarGrid stroke="#e2e8f0" />
            <PolarAngleAxis 
              dataKey="dimension" 
              tick={{ fill: '#64748b', fontSize: 11 }}
            />
            <PolarRadiusAxis 
              angle={30} 
              domain={[0, 7]} 
              tick={{ fill: '#94a3b8', fontSize: 10 }}
            />
            <Radar
              name="점수"
              dataKey="score"
              stroke="#6366f1"
              fill="#6366f1"
              fillOpacity={0.3}
              strokeWidth={2}
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#fff', 
                border: '1px solid #e2e8f0',
                borderRadius: '12px',
                boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)'
              }}
              formatter={(value) => [`${value}/7`, '점수']}
            />
          </RadarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

/**
 * 상위 3개 하위 차원 카드
 */
const TopSubDimensions = ({ topThree }) => (
  <div className="bg-white rounded-3xl shadow-sm p-6 md:p-8 border border-slate-100">
    <div className="flex items-center space-x-3 mb-6">
      <div className="p-3 bg-amber-100 rounded-2xl">
        <Award className="w-6 h-6 text-amber-600" />
      </div>
      <div>
        <h3 className="text-lg font-bold text-slate-800">당신의 핵심 패턴 TOP 3</h3>
        <p className="text-xs text-slate-400">가장 두드러지는 하위 차원</p>
      </div>
    </div>

    <div className="space-y-4">
      {topThree.map((item, index) => {
        const info = SUB_DIMENSION_INFO[item.key];
        const medals = ['🥇', '🥈', '🥉'];
        
        return (
          <div 
            key={item.key}
            className={`p-4 rounded-2xl border-2 transition-all ${
              index === 0 ? 'border-amber-200 bg-amber-50' :
              index === 1 ? 'border-slate-200 bg-slate-50' :
              'border-orange-100 bg-orange-50'
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <span className="text-2xl">{medals[index]}</span>
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="text-lg">{info?.emoji}</span>
                    <span className="font-bold text-slate-800">{info?.name}</span>
                  </div>
                  <p className="text-sm text-slate-500">{info?.desc}</p>
                </div>
              </div>
              <div className="text-right">
                <span className="text-2xl font-bold text-indigo-600">{item.value}</span>
                <span className="text-slate-400">/7</span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  </div>
);

// ═══════════════════════════════════════════════════════════════
// MAIN COMPONENT
// ═══════════════════════════════════════════════════════════════

export default function Result({ 
  results, 
  onRestart, 
  onShowPDF,
  showPDFPreview,
  showShareMenu,
  onToggleShare
}) {
  if (!results) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50/30 to-purple-50/30 pb-12">
      {/* 모달들 */}
      <ShareMenu isOpen={showShareMenu} onClose={onToggleShare} results={results} />
      <PDFPreviewModal isOpen={showPDFPreview} onClose={onShowPDF} results={results} />

      <div className="max-w-5xl mx-auto px-4 py-8 md:py-12 space-y-8">
        
        {/* ─────────────────────────────────────────────────────────── */}
        {/* HERO: 애착 유형 헤더 */}
        {/* ─────────────────────────────────────────────────────────── */}
        <div className="bg-white rounded-3xl shadow-lg p-8 md:p-12 text-center border border-slate-100 relative overflow-hidden">
          {/* 배경 장식 */}
          <div className="absolute top-0 left-0 w-64 h-64 bg-indigo-100 rounded-full -translate-x-1/2 -translate-y-1/2 opacity-50" />
          <div className="absolute bottom-0 right-0 w-48 h-48 bg-purple-100 rounded-full translate-x-1/2 translate-y-1/2 opacity-50" />
          
          <div className="relative z-10">
            {/* 이모지 */}
            <div className={`inline-flex items-center justify-center w-28 h-28 rounded-full ${results.attachmentType.color?.replace('text-', 'bg-').split(' ')[0] || 'bg-indigo-100'} text-6xl mb-6 shadow-inner`}>
              {results.attachmentType.emoji}
            </div>

            {/* 유형 이름 */}
            <h1 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">
              {results.name}님의 애착 유형은
            </h1>
            <div className="inline-block">
              <span className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                {results.attachmentType.name}
              </span>
            </div>

            {/* 백분위 배지 */}
            <div className="flex justify-center gap-4 mt-6">
              <div className="bg-red-50 px-4 py-2 rounded-full">
                <span className="text-sm text-red-600 font-medium">
                  불안 상위 {100 - results.anxietyPercentile}%
                </span>
              </div>
              <div className="bg-purple-50 px-4 py-2 rounded-full">
                <span className="text-sm text-purple-600 font-medium">
                  회피 상위 {100 - results.avoidancePercentile}%
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* ─────────────────────────────────────────────────────────── */}
        {/* 점수 패널 (2열 그리드) */}
        {/* ─────────────────────────────────────────────────────────── */}
        <div className="grid md:grid-cols-2 gap-6">
          <ScoreCard
            title="불안 차원"
            score={results.anxiety}
            level={results.anxietyLevel}
            percentile={results.anxietyPercentile}
            icon={Heart}
            color="text-red-500"
            bgColor="bg-red-50"
          />
          <ScoreCard
            title="회피 차원"
            score={results.avoidance}
            level={results.avoidanceLevel}
            percentile={results.avoidancePercentile}
            icon={Brain}
            color="text-purple-500"
            bgColor="bg-purple-50"
          />
        </div>

        {/* ─────────────────────────────────────────────────────────── */}
        {/* 레이더 차트 & 상위 3개 하위 차원 */}
        {/* ─────────────────────────────────────────────────────────── */}
        <div className="grid md:grid-cols-2 gap-6">
          <AttachmentRadarChart results={results} />
          <TopSubDimensions topThree={results.topThree} />
        </div>

        {/* ─────────────────────────────────────────────────────────── */}
        {/* 무료 요약 섹션 */}
        {/* ─────────────────────────────────────────────────────────── */}
        <div className="bg-white rounded-3xl shadow-sm p-6 md:p-8 border border-slate-100">
          <div className="flex items-center space-x-3 mb-6">
            <div className="p-3 bg-emerald-100 rounded-2xl">
              <BookOpen className="w-6 h-6 text-emerald-600" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-800">무료 결과 요약</h3>
              <p className="text-xs text-slate-400">Your Free Summary</p>
            </div>
          </div>

          <div className="bg-gradient-to-br from-slate-50 to-indigo-50/50 rounded-2xl p-6 border border-slate-100">
            <p className="text-slate-700 leading-relaxed text-lg">
              {results.attachmentType.summaryHook}
            </p>
          </div>

          <div className="mt-4 flex items-center justify-center space-x-2 text-sm text-slate-400">
            <Sparkles className="w-4 h-4" />
            <span>더 자세한 분석은 전체 리포트에서 확인하세요</span>
          </div>
        </div>

        {/* ─────────────────────────────────────────────────────────── */}
        {/* 유료 리포트 CTA (최대 강조) */}
        {/* ─────────────────────────────────────────────────────────── */}
        <div className="bg-gradient-to-br from-indigo-900 via-purple-900 to-indigo-800 rounded-3xl shadow-2xl p-8 md:p-12 text-white relative overflow-hidden">
          {/* 배경 장식 */}
          <div className="absolute top-0 left-0 w-96 h-96 bg-white/5 rounded-full -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-64 h-64 bg-purple-500/20 rounded-full translate-x-1/2 translate-y-1/2" />
          <div className="absolute top-1/2 right-1/4 w-32 h-32 bg-pink-500/10 rounded-full" />

          <div className="relative z-10">
            {/* 배지 */}
            <div className="flex justify-center mb-6">
              <div className="inline-flex items-center space-x-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
                <Star className="w-4 h-4 text-yellow-400" />
                <span className="text-sm font-medium">4.9/5.0 평점 • 2,847명 구매</span>
              </div>
            </div>

            <div className="text-center mb-8">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                당신만을 위한 심층 분석 리포트
              </h2>
              <p className="text-indigo-200 text-lg max-w-2xl mx-auto">
                40페이지 분량의 과학 기반 맞춤형 가이드로 
                관계 패턴을 이해하고 변화를 시작하세요
              </p>
            </div>

            {/* 포함 내용 */}
            <div className="grid md:grid-cols-3 gap-4 mb-8">
              {[
                { icon: Target, text: '12개 하위차원 정밀 분석' },
                { icon: Brain, text: '뇌과학 기반 해석' },
                { icon: Zap, text: '21일 변화 플랜' },
                { icon: Shield, text: '관계 유형별 궁합' },
                { icon: BookOpen, text: '실전 대화 스크립트 20개' },
                { icon: TrendingUp, text: '성장 로드맵 제공' },
              ].map((item, i) => (
                <div key={i} className="flex items-center space-x-3 bg-white/10 backdrop-blur-sm rounded-xl p-3">
                  <item.icon className="w-5 h-5 text-indigo-300" />
                  <span className="text-sm">{item.text}</span>
                </div>
              ))}
            </div>

            {/* CTA 버튼 */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href={results.attachmentType.purchaseLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto bg-white text-indigo-900 px-10 py-4 rounded-full font-bold text-lg hover:bg-indigo-50 transition-all shadow-xl hover:shadow-2xl transform hover:-translate-y-1 flex items-center justify-center space-x-2"
              >
                <Download className="w-5 h-5" />
                <span>40페이지 심층 리포트 구매</span>
              </a>
              <button
                onClick={onShowPDF}
                className="w-full sm:w-auto border-2 border-white/30 text-white px-8 py-4 rounded-full font-medium hover:bg-white/10 transition-all flex items-center justify-center space-x-2"
              >
                <ExternalLink className="w-5 h-5" />
                <span>미리보기</span>
              </button>
            </div>

            {/* 보장 */}
            <div className="flex items-center justify-center space-x-6 mt-8 text-sm text-indigo-300">
              <div className="flex items-center space-x-1">
                <CheckCircle2 className="w-4 h-4" />
                <span>즉시 다운로드</span>
              </div>
              <div className="flex items-center space-x-1">
                <Shield className="w-4 h-4" />
                <span>안전 결제</span>
              </div>
              <div className="flex items-center space-x-1">
                <Star className="w-4 h-4" />
                <span>만족 보장</span>
              </div>
            </div>
          </div>
        </div>

        {/* ─────────────────────────────────────────────────────────── */}
        {/* 하단 액션 버튼 */}
        {/* ─────────────────────────────────────────────────────────── */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={onRestart}
            className="w-full sm:w-auto flex items-center justify-center space-x-2 bg-white border-2 border-slate-200 text-slate-700 px-8 py-4 rounded-full font-medium hover:bg-slate-50 hover:border-slate-300 transition-all"
          >
            <RefreshCw className="w-5 h-5" />
            <span>테스트 다시하기</span>
          </button>
          <button
            onClick={onToggleShare}
            className="w-full sm:w-auto flex items-center justify-center space-x-2 bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-8 py-4 rounded-full font-medium hover:from-indigo-600 hover:to-purple-600 transition-all shadow-lg"
          >
            <Share2 className="w-5 h-5" />
            <span>결과 공유하기</span>
          </button>
        </div>

        {/* 푸터 */}
        <div className="text-center text-sm text-slate-400 pt-8">
          <p>© 2024 Attachment Test. Based on ECR-R (Fraley et al., 2000)</p>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
// PROP TYPES (TypeScript 전환 시 참고)
// ═══════════════════════════════════════════════════════════════

/**
 * @typedef {Object} AttachmentType
 * @property {string} name - 유형 이름
 * @property {string} emoji - 이모지
 * @property {string} color - Tailwind 색상 클래스
 * @property {string} summaryHook - 무료 요약
 * @property {string} purchaseLink - 구매 링크
 */

/**
 * @typedef {Object} Results
 * @property {number} anxiety - 불안 점수
 * @property {number} avoidance - 회피 점수
 * @property {string} anxietyLevel - 불안 수준
 * @property {string} avoidanceLevel - 회피 수준
 * @property {number} anxietyPercentile - 불안 백분위
 * @property {number} avoidancePercentile - 회피 백분위
 * @property {AttachmentType} attachmentType - 애착 유형 정보
 * @property {Object} subDimensions - 하위 차원 점수
 * @property {Array} topThree - 상위 3개 하위 차원
 * @property {string} name - 참여자 이름
 */

/**
 * @typedef {Object} ResultProps
 * @property {Results} results - 결과 객체
 * @property {Function} onRestart - 재시작 함수
 * @property {Function} onShowPDF - PDF 미리보기 토글
 * @property {boolean} showPDFPreview - PDF 미리보기 상태
 * @property {boolean} showShareMenu - 공유 메뉴 상태
 * @property {Function} onToggleShare - 공유 메뉴 토글
 */
