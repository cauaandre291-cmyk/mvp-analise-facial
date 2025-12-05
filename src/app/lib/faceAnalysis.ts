import { FacialAnalysis } from '../types';

// Simulação de análise facial para MVP
// Em produção, isso seria substituído por uma API de IA real
export function analyzeFace(imageUrl: string): Promise<FacialAnalysis> {
  return new Promise((resolve) => {
    // Simula tempo de processamento
    setTimeout(() => {
      // Gera scores aleatórios mas realistas
      const symmetry = Math.floor(Math.random() * 25) + 70; // 70-95
      const proportion = Math.floor(Math.random() * 25) + 68; // 68-93
      const harmony = Math.floor(Math.random() * 25) + 72; // 72-97
      const skinQuality = Math.floor(Math.random() * 20) + 75; // 75-95
      
      const overallScore = Math.floor(
        (symmetry * 0.3 + proportion * 0.25 + harmony * 0.25 + skinQuality * 0.2)
      );

      const faceShapes: FacialAnalysis['faceShape'][] = [
        'oval', 'round', 'square', 'heart', 'diamond', 'oblong'
      ];
      const randomFaceShape = faceShapes[Math.floor(Math.random() * faceShapes.length)];

      const hairstylesByFaceShape: Record<FacialAnalysis['faceShape'], string[]> = {
        oval: [
          'Qualquer estilo funciona bem com seu rosto oval equilibrado',
          'Franja lateral para adicionar dimensão',
          'Corte em camadas para movimento natural',
          'Bob longo ou médio para elegância'
        ],
        round: [
          'Cortes com volume no topo para alongar o rosto',
          'Franja lateral assimétrica para criar ângulos',
          'Camadas longas que emolduram o rosto',
          'Evite cortes muito curtos ou franjas retas'
        ],
        square: [
          'Ondas suaves para suavizar ângulos fortes',
          'Camadas longas e texturizadas',
          'Franja lateral para suavizar a testa',
          'Bob longo com pontas viradas para dentro'
        ],
        heart: [
          'Comprimento até o queixo para equilibrar',
          'Franja lateral ou cortina para suavizar a testa',
          'Ondas na altura do queixo',
          'Evite volume excessivo no topo'
        ],
        diamond: [
          'Franja lateral para suavizar a testa',
          'Volume nas laterais na altura das maçãs',
          'Bob texturizado até o queixo',
          'Ondas suaves para adicionar largura'
        ],
        oblong: [
          'Franja para encurtar visualmente o rosto',
          'Ondas e cachos para adicionar largura',
          'Cortes na altura do ombro',
          'Evite cabelos muito longos e lisos'
        ]
      };

      const recommendations = [
        'Mantenha uma rotina de skincare consistente com limpeza, hidratação e protetor solar',
        'Beba pelo menos 2 litros de água por dia para manter a pele hidratada',
        'Durma 7-8 horas por noite para regeneração celular',
        'Pratique exercícios regularmente para melhorar a circulação sanguínea',
        'Considere suplementação de colágeno e vitaminas após consulta médica',
        'Use produtos com ácido hialurônico para hidratação profunda',
        'Faça massagens faciais para estimular a circulação',
        'Evite exposição excessiva ao sol e use protetor solar diariamente'
      ];

      // Seleciona 4-5 recomendações aleatórias
      const shuffledRecommendations = recommendations
        .sort(() => Math.random() - 0.5)
        .slice(0, Math.floor(Math.random() * 2) + 4);

      const analysis: FacialAnalysis = {
        overallScore,
        symmetry,
        proportion,
        harmony,
        faceShape: randomFaceShape,
        skinQuality,
        features: {
          eyes: Math.floor(Math.random() * 20) + 75,
          nose: Math.floor(Math.random() * 20) + 70,
          lips: Math.floor(Math.random() * 20) + 72,
          jawline: Math.floor(Math.random() * 20) + 68
        },
        recommendations: shuffledRecommendations,
        hairstyleSuggestions: hairstylesByFaceShape[randomFaceShape]
      };

      resolve(analysis);
    }, 2500); // 2.5 segundos de "análise"
  });
}
