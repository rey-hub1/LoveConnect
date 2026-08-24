import re

with open('src/pages/Play.tsx', 'r') as f:
    content = f.read()

# Find where Home function starts
home_start = content.find('export default function Home() {')

header = content[:home_start]

# Add imports for Play
header = header.replace(
    "import React, { useState, useEffect, useMemo } from 'react';",
    "import React, { useState, useEffect, useMemo } from 'react';\nimport { useParams, useNavigate } from 'react-router-dom';"
)

play_function = """export default function Play() {
  const { language, t } = useLanguage();
  const { isPaper } = useTheme();
  const navigate = useNavigate();
  const { modeId } = useParams<{ modeId: string }>();
  const mode = modeId as Mode;

  const [currentIndex, setCurrentIndex] = useState<number | null>(null);
  const [seenIndices, setSeenIndices] = useState<number[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const [scoreCowok, setScoreCowok] = useState(0);
  const [scoreCewek, setScoreCewek] = useState(0);

  const modeConfigs: ModeConfig[] = useMemo(() => {
    const visual = (key: Mode) =>
      isPaper ? { ...MODE_VISUALS[key], ...PAPER_MODE_COLORS[key] } : MODE_VISUALS[key];

    return [
      { key: 'casual', ...visual('casual'), label: t('mode.casual.label'), tagline: t('mode.casual.tagline'), desc: t('mode.casual.desc'), ctaLabel: t('mode.casual.cta') },
      { key: 'deep', ...visual('deep'), label: t('mode.deep.label'), tagline: t('mode.deep.tagline'), desc: t('mode.deep.desc'), ctaLabel: t('mode.deep.cta') },
      { key: 'versus', ...visual('versus'), label: t('mode.versus.label'), tagline: t('mode.versus.tagline'), desc: t('mode.versus.desc'), ctaLabel: t('mode.versus.cta') },
      { key: 'married', ...visual('married'), label: t('mode.married.label'), tagline: t('mode.married.tagline'), desc: t('mode.married.desc'), ctaLabel: t('mode.married.cta') },
      { key: 'boysgang', ...visual('boysgang'), label: t('mode.boysgang.label'), tagline: t('mode.boysgang.tagline'), desc: t('mode.boysgang.desc'), ctaLabel: t('mode.boysgang.cta') },
      { key: 'girlsgang', ...visual('girlsgang'), label: t('mode.girlsgang.label'), tagline: t('mode.girlsgang.tagline'), desc: t('mode.girlsgang.desc'), ctaLabel: t('mode.girlsgang.cta') },
      { key: 'family', ...visual('family'), label: t('mode.family.label'), tagline: t('mode.family.tagline'), desc: t('mode.family.desc'), ctaLabel: t('mode.family.cta') },
    ];
  }, [t, isPaper]);

  const activeCfg = modeConfigs.find(c => c.key === mode) ?? null;

  useEffect(() => {
    document.title = mode && activeCfg
      ? `${activeCfg.label} | Truth or Truth`
      : 'Truth or Truth — Deep Conversation & Relationship Game';
  }, [mode, activeCfg]);

  const renderFormattedText = (text: string, type: Mode) => {
    const color = modeConfigs.find(c => c.key === type)?.color ?? '#c9a96e';
    const parts = text.split(/(\*.*?\*)/g);
    return parts.map((part, index) => {
      if (part.startsWith('*') && part.endsWith('*')) {
        return (
          <span key={index} style={{ color, fontWeight: 600 }}>
            {part.slice(1, -1)}
          </span>
        );
      }
      return part;
    });
  };

  const getQuestionsPool = () => {
    if (mode === 'versus') return versusQuestions;
    if (mode === 'casual') return casualQuestions;
    if (mode === 'deep') return deepQuestions;
    if (mode === 'boysgang') return boysGangQuestions;
    if (mode === 'girlsgang') return girlsGangQuestions;
    if (mode === 'family') return familyQuestions;
    return marriedQuestions;
  };

  const generateQuestion = () => {
    setIsLoading(true);
    setIsCompleted(false);

    const pool = getQuestionsPool()[language];
    const availableIndices = Array.from({ length: pool.length }, (_, i) => i).filter(i => !seenIndices.includes(i));

    if (availableIndices.length === 0) {
      setTimeout(() => { setIsCompleted(true); setIsLoading(false); }, 50);
      return;
    }

    const nextIndex = availableIndices[Math.floor(Math.random() * availableIndices.length)];
    setSeenIndices(prev => [...prev, nextIndex]);

    setTimeout(() => { 
        setCurrentIndex(nextIndex); 
        setIsLoading(false); 
    }, 10);
  };

  // Run once on mount
  useEffect(() => {
    generateQuestion();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleVersusVote = (target: 'cowok' | 'cewek') => {
    if (currentIndex === null || mode !== 'versus') return;
    const pool = versusQuestions[language];
    const currentQ = pool[currentIndex];
    
    const pts = currentQ.isNegative ? -1 : 1;
    if (target === 'cowok') setScoreCowok(p => p + pts);
    else setScoreCewek(p => p + pts);
    generateQuestion();
  };

  const resetMode = () => {
    setIsLoading(true);
    setTimeout(() => {
      setSeenIndices([]);
      setScoreCowok(0);
      setScoreCewek(0);
      setIsCompleted(false);
      // We need to pass empty array directly since state update is async
      const pool = getQuestionsPool()[language];
      const nextIndex = Math.floor(Math.random() * pool.length);
      setSeenIndices([nextIndex]);
      setCurrentIndex(nextIndex);
      setIsLoading(false);
    }, 50);
  };

  const getProgressPct = () => {
    if (isCompleted) return 100;
    const pool = getQuestionsPool()[language];
    return (seenIndices.length / pool.length) * 100;
  };

  const getProgressLabel = () => {
    const pool = getQuestionsPool()[language];
    return `${seenIndices.length} / ${pool.length}`;
  };

  let currentQuestionText = null;
  if (currentIndex !== null) {
      const pool = getQuestionsPool()[language];
      if (mode === 'versus') {
          currentQuestionText = pool[currentIndex].text;
      } else {
          currentQuestionText = pool[currentIndex];
      }
  }

  return (
    <Layout>
      <div className="max-w-[1200px] mx-auto w-full flex flex-col items-center justify-center min-h-[60vh]">
        <div className="w-full flex flex-col items-center justify-center gap-12 md:gap-16">
            <div className="w-full max-w-2xl mx-auto flex justify-center">
              <OracleCard
                mode={mode!}
                activeCfg={activeCfg}
                currentQuestion={currentQuestionText}
                isLoading={isLoading}
                isCompleted={isCompleted}
                scoreCowok={scoreCowok}
                scoreCewek={scoreCewek}
                progressPct={getProgressPct()}
                progressLabel={getProgressLabel()}
                renderFormattedText={renderFormattedText}
                onNext={generateQuestion}
                onVersusVote={handleVersusVote}
                onReset={resetMode}
                onChangeMode={() => navigate('/')}
              />
            </div>
        </div>
      </div>
    </Layout>
  );
}
"""

with open('src/pages/Play.tsx', 'w') as f:
    f.write(header + play_function)
