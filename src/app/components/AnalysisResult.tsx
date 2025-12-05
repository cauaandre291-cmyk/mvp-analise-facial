"use client";

import { FacialAnalysis } from '../types';
import { Sparkles, TrendingUp, Scissors, Heart } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';

interface AnalysisResultProps {
  analysis: FacialAnalysis;
  imageUrl: string;
}

export default function AnalysisResult({ analysis, imageUrl }: AnalysisResultProps) {
  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600 dark:text-green-400';
    if (score >= 60) return 'text-blue-600 dark:text-blue-400';
    if (score >= 40) return 'text-yellow-600 dark:text-yellow-400';
    return 'text-orange-600 dark:text-orange-400';
  };

  const getScoreGradient = (score: number) => {
    if (score >= 80) return 'from-green-500 to-emerald-500';
    if (score >= 60) return 'from-blue-500 to-cyan-500';
    if (score >= 40) return 'from-yellow-500 to-orange-500';
    return 'from-orange-500 to-red-500';
  };

  const faceShapeLabels: Record<FacialAnalysis['faceShape'], string> = {
    oval: 'Oval',
    round: 'Redondo',
    square: 'Quadrado',
    heart: 'Coração',
    diamond: 'Diamante',
    oblong: 'Oblongo'
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6 sm:space-y-8">
      {/* Score Principal */}
      <Card className="p-6 sm:p-8 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-950 dark:to-pink-950 border-2">
        <div className="flex flex-col sm:flex-row items-center gap-6">
          <img 
            src={imageUrl} 
            alt="Análise" 
            className="w-32 h-32 sm:w-40 sm:h-40 rounded-2xl object-cover shadow-xl"
          />
          <div className="flex-1 text-center sm:text-left">
            <div className="flex items-center justify-center sm:justify-start gap-2 mb-3">
              <Sparkles className="w-6 h-6 text-purple-600 dark:text-purple-400" />
              <h2 className="text-2xl sm:text-3xl font-bold">GlowScore</h2>
            </div>
            <div className={`text-6xl sm:text-7xl font-bold mb-2 bg-gradient-to-r ${getScoreGradient(analysis.overallScore)} bg-clip-text text-transparent`}>
              {analysis.overallScore}%
            </div>
            <p className="text-gray-600 dark:text-gray-400">
              Índice de Beleza Geral
            </p>
          </div>
        </div>
      </Card>

      {/* Análise Detalhada */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <Card className="p-5">
          <h3 className="font-semibold mb-3 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-purple-600" />
            Simetria
          </h3>
          <div className="space-y-2">
            <Progress value={analysis.symmetry} className="h-3" />
            <p className={`text-2xl font-bold ${getScoreColor(analysis.symmetry)}`}>
              {analysis.symmetry}%
            </p>
          </div>
        </Card>

        <Card className="p-5">
          <h3 className="font-semibold mb-3 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-blue-600" />
            Proporção
          </h3>
          <div className="space-y-2">
            <Progress value={analysis.proportion} className="h-3" />
            <p className={`text-2xl font-bold ${getScoreColor(analysis.proportion)}`}>
              {analysis.proportion}%
            </p>
          </div>
        </Card>

        <Card className="p-5">
          <h3 className="font-semibold mb-3 flex items-center gap-2">
            <Heart className="w-5 h-5 text-pink-600" />
            Harmonia
          </h3>
          <div className="space-y-2">
            <Progress value={analysis.harmony} className="h-3" />
            <p className={`text-2xl font-bold ${getScoreColor(analysis.harmony)}`}>
              {analysis.harmony}%
            </p>
          </div>
        </Card>
      </div>

      {/* Características Faciais */}
      <Card className="p-6">
        <h3 className="text-xl font-bold mb-4">Análise de Características</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {Object.entries(analysis.features).map(([feature, score]) => (
            <div key={feature} className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="capitalize text-sm font-medium">
                  {feature === 'eyes' ? 'Olhos' : 
                   feature === 'nose' ? 'Nariz' : 
                   feature === 'lips' ? 'Lábios' : 'Mandíbula'}
                </span>
                <span className={`font-bold ${getScoreColor(score)}`}>
                  {score}%
                </span>
              </div>
              <Progress value={score} className="h-2" />
            </div>
          ))}
        </div>
        <div className="mt-4 pt-4 border-t">
          <p className="text-sm text-gray-600 dark:text-gray-400">
            <strong>Formato do Rosto:</strong> {faceShapeLabels[analysis.faceShape]}
          </p>
        </div>
      </Card>

      {/* Sugestões de Cortes */}
      <Card className="p-6 bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-950 dark:to-cyan-950">
        <div className="flex items-center gap-2 mb-4">
          <Scissors className="w-6 h-6 text-blue-600 dark:text-blue-400" />
          <h3 className="text-xl font-bold">Cortes Recomendados</h3>
        </div>
        <ul className="space-y-2">
          {analysis.hairstyleSuggestions.map((suggestion, index) => (
            <li key={index} className="flex items-start gap-2">
              <span className="text-blue-600 dark:text-blue-400 mt-1">✓</span>
              <span className="text-sm sm:text-base">{suggestion}</span>
            </li>
          ))}
        </ul>
      </Card>

      {/* Recomendações */}
      <Card className="p-6 bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950 dark:to-emerald-950">
        <div className="flex items-center gap-2 mb-4">
          <Sparkles className="w-6 h-6 text-green-600 dark:text-green-400" />
          <h3 className="text-xl font-bold">Recomendações Personalizadas</h3>
        </div>
        <ul className="space-y-3">
          {analysis.recommendations.map((recommendation, index) => (
            <li key={index} className="flex items-start gap-2">
              <span className="text-green-600 dark:text-green-400 mt-1">•</span>
              <span className="text-sm sm:text-base">{recommendation}</span>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}
