'use client';

import { FaceAnalysis } from '@/types';
import { Sparkles, TrendingUp, Users, Heart, Scissors, Lightbulb, Target, Award, Zap, Download, Check } from 'lucide-react';
import { RadialBarChart, RadialBar, Legend, ResponsiveContainer, PolarAngleAxis } from 'recharts';
import { useState, useRef } from 'react';
import html2canvas from 'html2canvas';

interface AnalysisResultProps {
  analysis: FaceAnalysis;
  onNewAnalysis: () => void;
  imageUrl?: string;
}

export default function AnalysisResult({ analysis, onNewAnalysis, imageUrl }: AnalysisResultProps) {
  const [selectedMetrics, setSelectedMetrics] = useState<string[]>([]);
  const [isDownloading, setIsDownloading] = useState(false);
  const downloadRef = useRef<HTMLDivElement>(null);

  const getScoreColor = (score: number) => {
    if (score >= 85) return 'from-green-400 to-emerald-500';
    if (score >= 70) return 'from-blue-400 to-cyan-500';
    if (score >= 50) return 'from-yellow-400 to-orange-500';
    return 'from-orange-400 to-red-500';
  };

  const getScoreLabel = (score: number) => {
    if (score >= 90) return 'Excepcional';
    if (score >= 80) return 'Excelente';
    if (score >= 70) return 'Muito Bom';
    if (score >= 60) return 'Bom';
    return 'Em Desenvolvimento';
  };

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'expert':
        return 'from-purple-500 to-pink-500';
      case 'avançado':
        return 'from-blue-500 to-cyan-500';
      case 'intermediário':
        return 'from-green-500 to-emerald-500';
      default:
        return 'from-yellow-500 to-orange-500';
    }
  };

  const getLevelIcon = (level: string) => {
    switch (level) {
      case 'expert':
        return '👑';
      case 'avançado':
        return '⭐';
      case 'intermediário':
        return '🌟';
      default:
        return '🌱';
    }
  };

  const chartData = [
    {
      name: 'Simetria',
      value: analysis.symmetryScore,
      fill: '#8b5cf6',
    },
    {
      name: 'Proporção',
      value: analysis.proportionScore,
      fill: '#ec4899',
    },
    {
      name: 'Harmonia',
      value: analysis.harmonyScore,
      fill: '#06b6d4',
    },
  ];

  const featureData = [
    { name: 'Olhos', score: analysis.facialFeatures.eyeSymmetry, icon: '👁️' },
    { name: 'Nariz', score: analysis.facialFeatures.noseHarmony, icon: '👃' },
    { name: 'Lábios', score: analysis.facialFeatures.lipProportion, icon: '👄' },
    { name: 'Maxilar', score: analysis.facialFeatures.jawlineDefinition, icon: '🦴' },
    { name: 'Maçãs', score: analysis.facialFeatures.cheekboneStructure, icon: '✨' },
    { name: 'Testa', score: analysis.facialFeatures.foreheadBalance, icon: '🧠' },
  ];

  const faceShapeLabels: Record<string, string> = {
    oval: 'Oval',
    round: 'Redondo',
    square: 'Quadrado',
    heart: 'Coração',
    diamond: 'Diamante',
    oblong: 'Oblongo',
  };

  // Métricas disponíveis para seleção
  const availableMetrics = [
    { id: 'beautyScore', name: 'GlowScore', value: analysis.beautyScore },
    { id: 'potentialScore', name: 'Potencial', value: analysis.potentialScore },
    { id: 'symmetryScore', name: 'Simetria', value: analysis.symmetryScore },
    { id: 'proportionScore', name: 'Proporção', value: analysis.proportionScore },
    { id: 'harmonyScore', name: 'Harmonia', value: analysis.harmonyScore },
    { id: 'eyeSymmetry', name: 'Olhos', value: Math.round(analysis.facialFeatures.eyeSymmetry) },
    { id: 'noseHarmony', name: 'Nariz', value: Math.round(analysis.facialFeatures.noseHarmony) },
    { id: 'lipProportion', name: 'Lábios', value: Math.round(analysis.facialFeatures.lipProportion) },
    { id: 'jawlineDefinition', name: 'Maxilar', value: Math.round(analysis.facialFeatures.jawlineDefinition) },
    { id: 'cheekboneStructure', name: 'Maçãs', value: Math.round(analysis.facialFeatures.cheekboneStructure) },
    { id: 'foreheadBalance', name: 'Testa', value: Math.round(analysis.facialFeatures.foreheadBalance) },
  ];

  const toggleMetric = (metricId: string) => {
    if (selectedMetrics.includes(metricId)) {
      setSelectedMetrics(selectedMetrics.filter(id => id !== metricId));
    } else {
      if (selectedMetrics.length < 6) {
        setSelectedMetrics([...selectedMetrics, metricId]);
      }
    }
  };

  const handleDownload = async () => {
    if (!downloadRef.current || selectedMetrics.length === 0) return;
    
    setIsDownloading(true);
    try {
      const canvas = await html2canvas(downloadRef.current, {
        backgroundColor: '#ffffff',
        scale: 2,
        logging: false,
      });
      
      const link = document.createElement('a');
      link.download = 'minha-analise-facial.png';
      link.href = canvas.toDataURL('image/png');
      link.click();
    } catch (error) {
      console.error('Erro ao gerar imagem:', error);
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div className="w-full max-w-6xl mx-auto space-y-6 sm:space-y-8">
      {/* Score Principal */}
      <div className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-3xl p-6 sm:p-8 text-white shadow-2xl">
        <div className="flex items-center justify-center mb-4">
          <Sparkles className="w-8 h-8 mr-2" />
          <h2 className="text-2xl sm:text-3xl font-bold">Seu GlowScore</h2>
        </div>
        <div className="text-center">
          <div className="text-6xl sm:text-8xl font-bold mb-2">
            {analysis.beautyScore}%
          </div>
          <div className="text-xl sm:text-2xl font-medium opacity-90">
            {getScoreLabel(analysis.beautyScore)}
          </div>
        </div>
      </div>

      {/* Medidor de Potencial */}
      <div className="bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 rounded-3xl p-6 sm:p-8 text-white shadow-2xl">
        <div className="flex items-center justify-center mb-6">
          <Target className="w-8 h-8 mr-2" />
          <h2 className="text-2xl sm:text-3xl font-bold">Medidor de Potencial</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Score de Potencial */}
          <div className="text-center">
            <div className="mb-4">
              <div className="text-5xl sm:text-7xl font-bold mb-2">
                {analysis.potentialScore}%
              </div>
              <p className="text-lg opacity-90">Potencial Máximo</p>
            </div>
            
            {/* Barra de Progresso */}
            <div className="relative w-full h-6 bg-white/20 rounded-full overflow-hidden">
              <div
                className="absolute top-0 left-0 h-full bg-gradient-to-r from-yellow-300 to-green-300 transition-all duration-1000 ease-out"
                style={{ width: `${analysis.potentialScore}%` }}
              />
              <div className="absolute inset-0 flex items-center justify-center text-sm font-bold">
                {analysis.beautyScore}% → {analysis.potentialScore}%
              </div>
            </div>
            
            {/* Crescimento Estimado */}
            <div className="mt-4 p-4 bg-white/10 rounded-xl backdrop-blur-sm">
              <div className="flex items-center justify-center space-x-2">
                <Zap className="w-5 h-5 text-yellow-300" />
                <span className="text-lg font-semibold">
                  +{analysis.potentialInsights.estimatedGrowth}% de crescimento possível
                </span>
              </div>
            </div>
          </div>

          {/* Nível Atual */}
          <div className="space-y-4">
            <div className={`p-6 bg-gradient-to-br ${getLevelColor(analysis.potentialInsights.currentLevel)} rounded-2xl text-center`}>
              <div className="text-5xl mb-2">{getLevelIcon(analysis.potentialInsights.currentLevel)}</div>
              <h3 className="text-2xl font-bold mb-1">Nível {analysis.potentialInsights.currentLevel}</h3>
              <p className="text-sm opacity-90">Seu nível atual de desenvolvimento</p>
            </div>

            {/* Pontos Fortes */}
            <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
              <div className="flex items-center mb-3">
                <Award className="w-5 h-5 mr-2 text-yellow-300" />
                <h4 className="font-semibold">Pontos Fortes</h4>
              </div>
              <ul className="space-y-2 text-sm">
                {analysis.potentialInsights.strengths.map((strength, index) => (
                  <li key={index} className="flex items-start">
                    <span className="mr-2">✓</span>
                    <span>{strength}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Áreas de Melhoria */}
        <div className="mt-6 p-6 bg-white/10 rounded-2xl backdrop-blur-sm">
          <h4 className="font-semibold text-lg mb-4 flex items-center">
            <TrendingUp className="w-5 h-5 mr-2" />
            Áreas de Melhoria
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {analysis.potentialInsights.improvementAreas.map((area, index) => (
              <div key={index} className="flex items-center p-3 bg-white/10 rounded-lg">
                <span className="mr-2">🎯</span>
                <span className="text-sm">{area}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Próximos Passos */}
        <div className="mt-6 p-6 bg-white/10 rounded-2xl backdrop-blur-sm">
          <h4 className="font-semibold text-lg mb-4 flex items-center">
            <Lightbulb className="w-5 h-5 mr-2" />
            Próximos Passos
          </h4>
          <ol className="space-y-3">
            {analysis.potentialInsights.nextSteps.map((step, index) => (
              <li key={index} className="flex items-start">
                <span className="flex-shrink-0 w-6 h-6 bg-white/20 rounded-full flex items-center justify-center mr-3 text-sm font-bold">
                  {index + 1}
                </span>
                <span className="text-sm pt-0.5">{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* Seção de Download - NOVO */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
        <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-6 flex items-center">
          <Download className="w-5 h-5 mr-2 text-purple-500" />
          Baixar Minha Análise
        </h3>

        {/* Seletor de Métricas */}
        <div className="mb-6">
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
            Selecione até 6 análises para incluir na sua imagem de download:
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {availableMetrics.map((metric) => (
              <button
                key={metric.id}
                onClick={() => toggleMetric(metric.id)}
                disabled={!selectedMetrics.includes(metric.id) && selectedMetrics.length >= 6}
                className={`p-3 rounded-xl border-2 transition-all duration-200 ${
                  selectedMetrics.includes(metric.id)
                    ? 'border-purple-500 bg-purple-50 dark:bg-purple-900/20'
                    : 'border-gray-200 dark:border-gray-700 hover:border-purple-300 dark:hover:border-purple-700'
                } ${
                  !selectedMetrics.includes(metric.id) && selectedMetrics.length >= 6
                    ? 'opacity-50 cursor-not-allowed'
                    : 'cursor-pointer'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-medium text-gray-900 dark:text-gray-100">
                    {metric.name}
                  </span>
                  {selectedMetrics.includes(metric.id) && (
                    <Check className="w-4 h-4 text-purple-500" />
                  )}
                </div>
                <span className="text-lg font-bold text-purple-600 dark:text-purple-400">
                  {metric.value}%
                </span>
              </button>
            ))}
          </div>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
            {selectedMetrics.length}/6 análises selecionadas
          </p>
        </div>

        {/* Preview da Imagem de Download */}
        {selectedMetrics.length > 0 && (
          <div className="mb-6">
            <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
              Preview da sua imagem:
            </p>
            <div 
              ref={downloadRef}
              className="bg-gradient-to-br from-purple-500 to-pink-500 p-8 rounded-2xl"
            >
              {/* Foto em Círculo */}
              <div className="flex justify-center mb-6">
                {imageUrl ? (
                  <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-white shadow-2xl">
                    <img 
                      src={imageUrl} 
                      alt="Sua foto" 
                      className="w-full h-full object-cover"
                    />
                  </div>
                ) : (
                  <div className="w-32 h-32 rounded-full bg-white/20 border-4 border-white shadow-2xl flex items-center justify-center">
                    <Sparkles className="w-12 h-12 text-white" />
                  </div>
                )}
              </div>

              {/* Métricas Selecionadas */}
              <div className="grid grid-cols-2 gap-4">
                {selectedMetrics.map((metricId) => {
                  const metric = availableMetrics.find(m => m.id === metricId);
                  if (!metric) return null;
                  
                  return (
                    <div 
                      key={metric.id}
                      className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center border border-white/20"
                    >
                      <p className="text-white text-sm font-medium mb-1">
                        {metric.name}
                      </p>
                      <p className="text-white text-3xl font-bold">
                        {metric.value}%
                      </p>
                    </div>
                  );
                })}
              </div>

              {/* Marca d'água */}
              <div className="text-center mt-6">
                <p className="text-white/80 text-sm font-medium">
                  Análise Facial IA
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Botão de Download */}
        <button
          onClick={handleDownload}
          disabled={selectedMetrics.length === 0 || isDownloading}
          className={`w-full py-4 rounded-xl font-semibold transition-all duration-300 ${
            selectedMetrics.length === 0 || isDownloading
              ? 'bg-gray-300 dark:bg-gray-700 text-gray-500 dark:text-gray-400 cursor-not-allowed'
              : 'bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:shadow-2xl hover:scale-105'
          }`}
        >
          {isDownloading ? (
            <span className="flex items-center justify-center">
              <svg className="animate-spin h-5 w-5 mr-2" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              Gerando imagem...
            </span>
          ) : selectedMetrics.length === 0 ? (
            'Selecione pelo menos 1 análise'
          ) : (
            <span className="flex items-center justify-center">
              <Download className="w-5 h-5 mr-2" />
              Baixar Imagem
            </span>
          )}
        </button>
      </div>

      {/* Métricas Principais */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-4">
            <TrendingUp className="w-6 h-6 text-purple-500" />
            <span className="text-2xl font-bold text-gray-900 dark:text-gray-100">
              {analysis.symmetryScore}%
            </span>
          </div>
          <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400">Simetria</h3>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-4">
            <Users className="w-6 h-6 text-pink-500" />
            <span className="text-2xl font-bold text-gray-900 dark:text-gray-100">
              {analysis.proportionScore}%
            </span>
          </div>
          <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400">Proporção</h3>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-4">
            <Heart className="w-6 h-6 text-cyan-500" />
            <span className="text-2xl font-bold text-gray-900 dark:text-gray-100">
              {analysis.harmonyScore}%
            </span>
          </div>
          <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400">Harmonia</h3>
        </div>
      </div>

      {/* Gráfico de Características */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
        <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-6 flex items-center">
          <Sparkles className="w-5 h-5 mr-2 text-purple-500" />
          Análise Detalhada
        </h3>
        
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-6">
          {featureData.map((feature) => (
            <div key={feature.name} className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  {feature.icon} {feature.name}
                </span>
                <span className="text-sm font-bold text-gray-900 dark:text-gray-100">
                  {Math.round(feature.score)}%
                </span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                <div
                  className={`h-2 rounded-full bg-gradient-to-r ${getScoreColor(feature.score)}`}
                  style={{ width: `${feature.score}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="h-64 sm:h-80">
          <ResponsiveContainer width="100%" height="100%">
            <RadialBarChart
              cx="50%"
              cy="50%"
              innerRadius="20%"
              outerRadius="90%"
              data={chartData}
              startAngle={90}
              endAngle={-270}
            >
              <PolarAngleAxis type="number" domain={[0, 100]} angleAxisId={0} tick={false} />
              <RadialBar
                background
                dataKey="value"
                cornerRadius={10}
                label={{ position: 'insideStart', fill: '#fff', fontSize: 14 }}
              />
              <Legend
                iconSize={10}
                layout="horizontal"
                verticalAlign="bottom"
                align="center"
                wrapperStyle={{ paddingTop: '20px' }}
              />
            </RadialBarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Formato do Rosto */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
        <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-4">
          Formato do Rosto: {faceShapeLabels[analysis.faceShape]}
        </h3>
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          Seu rosto tem formato {faceShapeLabels[analysis.faceShape].toLowerCase()}, o que influencia nas melhores escolhas de cortes de cabelo e estilos.
        </p>
      </div>

      {/* Sugestões de Cortes */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
        <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-6 flex items-center">
          <Scissors className="w-5 h-5 mr-2 text-purple-500" />
          Cortes Recomendados
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {analysis.hairstyleSuggestions.map((style, index) => (
            <div
              key={index}
              className="p-4 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-gray-700 dark:to-gray-600 rounded-xl border border-purple-200 dark:border-gray-600"
            >
              <div className="flex items-start justify-between mb-2">
                <h4 className="font-semibold text-gray-900 dark:text-gray-100">{style.name}</h4>
                <span className="text-sm font-medium text-purple-600 dark:text-purple-400">
                  {style.suitability}% match
                </span>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-300">{style.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Recomendações */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
        <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-6 flex items-center">
          <Lightbulb className="w-5 h-5 mr-2 text-yellow-500" />
          Recomendações Personalizadas
        </h3>
        <div className="space-y-4">
          {analysis.recommendations.map((rec, index) => (
            <div
              key={index}
              className="p-4 bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-gray-700 dark:to-gray-600 rounded-xl border border-blue-200 dark:border-gray-600"
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    <span className="text-xs font-semibold px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full">
                      {rec.category}
                    </span>
                    <span
                      className={`text-xs font-semibold px-2 py-1 rounded-full ${
                        rec.priority === 'high'
                          ? 'bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200'
                          : rec.priority === 'medium'
                          ? 'bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200'
                          : 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200'
                      }`}
                    >
                      {rec.priority === 'high' ? 'Alta' : rec.priority === 'medium' ? 'Média' : 'Baixa'}
                    </span>
                  </div>
                  <h4 className="font-semibold text-gray-900 dark:text-gray-100 mb-1">{rec.title}</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-300">{rec.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Botão Nova Análise */}
      <div className="text-center">
        <button
          onClick={onNewAnalysis}
          className="px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl font-semibold hover:shadow-2xl hover:scale-105 transition-all duration-300"
        >
          Nova Análise
        </button>
      </div>

      {/* Aviso de Privacidade */}
      <div className="text-center text-sm text-gray-500 dark:text-gray-400 p-4 bg-gray-50 dark:bg-gray-800 rounded-xl">
        🔒 Sua foto foi processada localmente e será automaticamente deletada após a análise para garantir sua privacidade.
      </div>
    </div>
  );
}
