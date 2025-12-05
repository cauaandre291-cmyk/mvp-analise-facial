'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import ImageUpload from '@/components/ImageUpload';
import AnalysisResult from '@/components/AnalysisResult';
import { analyzeFace, clearImageData } from '@/lib/faceAnalysis';
import { FaceAnalysis } from '@/types';
import { Sparkles, Loader2, LogOut, User } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { Button } from '@/components/ui/button';

export default function Home() {
  const router = useRouter();
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState<FaceAnalysis | null>(null);
  const [imageData, setImageData] = useState<string | null>(null);
  const [user, setUser] = useState<any>(null);
  const [userProfile, setUserProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Verificar autenticação
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session) {
        setUser(session.user);
        loadUserProfile(session.user.id);
      } else {
        router.push('/auth');
      }
      setLoading(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session) {
        setUser(session.user);
        loadUserProfile(session.user.id);
      } else {
        router.push('/auth');
      }
    });

    return () => subscription.unsubscribe();
  }, [router]);

  const loadUserProfile = async (userId: string) => {
    try {
      const { data, error } = await supabase
        .from('user_profiles')
        .select('*')
        .eq('user_id', userId)
        .single();

      if (error && error.code !== 'PGRST116') {
        console.error('Erro ao carregar perfil:', error);
      }

      if (!data) {
        // Criar perfil se não existir
        const { data: newProfile, error: insertError } = await supabase
          .from('user_profiles')
          .insert([
            {
              user_id: userId,
              full_name: null,
              potential_score: 0,
            },
          ])
          .select()
          .single();

        if (insertError) {
          console.error('Erro ao criar perfil:', insertError);
          // Usar perfil local em caso de erro
          setUserProfile({ user_id: userId, potential_score: 0 });
        } else {
          setUserProfile(newProfile);
        }
      } else {
        setUserProfile(data);
      }
    } catch (error) {
      console.error('Erro no loadUserProfile:', error);
      // Usar perfil local em caso de erro
      setUserProfile({ user_id: userId, potential_score: 0 });
    }
  };

  const handleImageCapture = async (data: string) => {
    if (!user) return;

    setImageData(data);
    setIsAnalyzing(true);
    setProgress(0);

    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 90) {
          clearInterval(progressInterval);
          return 90;
        }
        return prev + 10;
      });
    }, 200);

    try {
      // Análise facial (não depende de storage)
      const analysis = await analyzeFace(data);
      setProgress(100);

      // Tentar salvar análise no banco (com fallback)
      try {
        const { error: insertError } = await supabase.from('analyses').insert([
          {
            user_id: user.id,
            image_url: data.substring(0, 100) + '...', // Salvar apenas preview
            overall_score: analysis.beautyScore,
            symmetry: analysis.symmetryScore,
            golden_ratio: analysis.proportionScore,
            skin_quality: analysis.harmonyScore,
            facial_harmony: analysis.harmonyScore,
            eye_appeal: analysis.facialFeatures.eyeSymmetry,
            smile_quality: analysis.facialFeatures.lipProportion,
            jawline_definition: analysis.facialFeatures.jawlineDefinition,
            cheekbone_prominence: analysis.facialFeatures.cheekboneStructure,
            nose_harmony: analysis.facialFeatures.noseHarmony,
            lip_fullness: analysis.facialFeatures.lipProportion,
          },
        ]);

        if (insertError) {
          console.error('Erro ao salvar análise (app continua funcionando):', insertError);
        }
      } catch (dbError) {
        console.error('Erro no banco (app continua funcionando):', dbError);
      }

      // Tentar atualizar potencial do usuário (com fallback)
      try {
        const newPotentialScore = (userProfile?.potential_score || 0) + Math.floor(analysis.beautyScore);
        const { error: updateError } = await supabase
          .from('user_profiles')
          .update({ potential_score: newPotentialScore })
          .eq('user_id', user.id);

        if (updateError) {
          console.error('Erro ao atualizar potencial (app continua funcionando):', updateError);
        } else {
          setUserProfile({ ...userProfile, potential_score: newPotentialScore });
        }
      } catch (updateError) {
        console.error('Erro ao atualizar perfil (app continua funcionando):', updateError);
      }

      setTimeout(() => {
        setResult(analysis);
        setIsAnalyzing(false);
      }, 500);
    } catch (error) {
      console.error('Erro na análise:', error);
      setIsAnalyzing(false);
      alert('Erro ao analisar a imagem. Tente novamente.');
    } finally {
      clearInterval(progressInterval);
    }
  };

  const handleNewAnalysis = () => {
    if (imageData) {
      clearImageData(imageData);
    }
    setResult(null);
    setImageData(null);
    setProgress(0);
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push('/auth');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-purple-500"></div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="container mx-auto px-4 py-8 sm:py-12">
        {/* Header com User Info */}
        <div className="flex justify-between items-center mb-8">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl shadow-lg">
              <Sparkles className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
                Glow<span className="bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">Score</span>
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {/* Medidor de Potencial */}
            <div className="hidden sm:flex items-center gap-2 bg-white dark:bg-gray-800 rounded-full px-4 py-2 shadow-lg border border-gray-200 dark:border-gray-700">
              <Sparkles className="w-5 h-5 text-purple-500" />
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400">Potencial</p>
                <p className="text-lg font-bold text-gray-900 dark:text-white">
                  {userProfile?.potential_score || 0}
                </p>
              </div>
            </div>

            {/* User Menu */}
            <div className="flex items-center gap-2">
              <div className="hidden sm:flex items-center gap-2 bg-white dark:bg-gray-800 rounded-full px-4 py-2 shadow-lg border border-gray-200 dark:border-gray-700">
                <User className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                <span className="text-sm font-medium text-gray-900 dark:text-white">
                  {user?.email?.split('@')[0]}
                </span>
              </div>
              <Button
                onClick={handleLogout}
                variant="outline"
                size="icon"
                className="rounded-full"
              >
                <LogOut className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>

        {/* Medidor de Potencial Mobile */}
        <div className="sm:hidden mb-6 bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-lg border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <User className="w-8 h-8 text-gray-600 dark:text-gray-400" />
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Usuário</p>
                <p className="font-medium text-gray-900 dark:text-white">
                  {user?.email?.split('@')[0]}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Sparkles className="w-6 h-6 text-purple-500" />
              <div className="text-right">
                <p className="text-xs text-gray-500 dark:text-gray-400">Potencial</p>
                <p className="text-xl font-bold text-gray-900 dark:text-white">
                  {userProfile?.potential_score || 0}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Title */}
        <div className="text-center mb-8 sm:mb-12">
          <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Descubra seu índice de beleza com análise facial por IA
          </p>
        </div>

        {/* Conteúdo Principal */}
        {!result && !isAnalyzing && (
          <ImageUpload onImageCapture={handleImageCapture} isAnalyzing={isAnalyzing} />
        )}

        {isAnalyzing && (
          <div className="max-w-2xl mx-auto">
            <div className="bg-white dark:bg-gray-800 rounded-3xl p-8 sm:p-12 shadow-2xl border border-gray-200 dark:border-gray-700">
              <div className="text-center space-y-6">
                <div className="flex justify-center">
                  <div className="relative">
                    <div className="w-20 h-20 border-4 border-purple-200 dark:border-purple-900 rounded-full"></div>
                    <div className="absolute top-0 left-0 w-20 h-20 border-4 border-purple-500 border-t-transparent rounded-full animate-spin"></div>
                    <Loader2 className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-8 h-8 text-purple-500 animate-pulse" />
                  </div>
                </div>
                
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                    Analisando sua foto...
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    Processando características faciais
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3 overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full transition-all duration-300 ease-out"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                  <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    {progress}%
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-4 pt-4">
                  <div className="text-center">
                    <div className="w-12 h-12 mx-auto mb-2 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center">
                      <span className="text-2xl">👁️</span>
                    </div>
                    <p className="text-xs text-gray-600 dark:text-gray-400">Simetria</p>
                  </div>
                  <div className="text-center">
                    <div className="w-12 h-12 mx-auto mb-2 bg-pink-100 dark:bg-pink-900 rounded-full flex items-center justify-center">
                      <span className="text-2xl">📏</span>
                    </div>
                    <p className="text-xs text-gray-600 dark:text-gray-400">Proporção</p>
                  </div>
                  <div className="text-center">
                    <div className="w-12 h-12 mx-auto mb-2 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                      <span className="text-2xl">✨</span>
                    </div>
                    <p className="text-xs text-gray-600 dark:text-gray-400">Harmonia</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {result && (
          <AnalysisResult 
            analysis={result} 
            onNewAnalysis={handleNewAnalysis} 
            imageUrl={imageData || undefined}
          />
        )}

        {/* Footer */}
        <div className="text-center mt-12 sm:mt-16 text-sm text-gray-500 dark:text-gray-400">
          <p className="mb-2">
            GlowScore utiliza análise facial avançada para fornecer insights personalizados
          </p>
          <p className="text-xs">
            Todas as análises são processadas com respeito à sua privacidade
          </p>
        </div>
      </div>
    </main>
  );
}
