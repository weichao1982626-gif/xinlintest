
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { View, TestCategory, QuizState, TestResult } from './types';
import { TESTS, generateQuestions, MORANDI_COLORS } from './constants';
import MangaPanel from './components/MangaPanel';
import * as htmlToImage from 'html-to-image';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>(View.Home);
  const [selectedCategory, setSelectedCategory] = useState<TestCategory | null>(null);
  const [quizState, setQuizState] = useState<QuizState | null>(null);
  const [result, setResult] = useState<TestResult | null>(null);
  const [customQuestionCount, setCustomQuestionCount] = useState<string>('20');
  const [isGeneratingImage, setIsGeneratingImage] = useState(false);

  // Transitions
  const pageVariants = {
    initial: { opacity: 0, x: 20 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -20 },
  };

  const startConfig = (id: TestCategory) => {
    setSelectedCategory(id);
    setCurrentView(View.Config);
  };

  const startQuiz = () => {
    if (!selectedCategory) return;
    const count = parseInt(customQuestionCount) || 20;
    const allQuestions = generateQuestions(selectedCategory);
    
    // Randomize selection from 200+ questions
    const shuffled = [...allQuestions].sort(() => 0.5 - Math.random());
    const selected = shuffled.slice(0, Math.min(count, 99));

    setQuizState({
      category: selectedCategory,
      totalQuestions: selected.length,
      currentIndex: 0,
      questions: selected,
      answers: {}
    });
    setCurrentView(View.Quiz);
  };

  const handleAnswer = (optionId: string) => {
    if (!quizState) return;
    
    const newAnswers = { ...quizState.answers, [quizState.currentIndex]: optionId };
    
    if (quizState.currentIndex < quizState.totalQuestions - 1) {
      setQuizState({
        ...quizState,
        currentIndex: quizState.currentIndex + 1,
        answers: newAnswers
      });
    } else {
      // Calculate Result
      finishQuiz(newAnswers);
    }
  };

  const finishQuiz = (answers: Record<number, string>) => {
    // Simulated Result Generation
    const mockResults: Record<TestCategory, TestResult> = {
      enneagram: {
        title: "探索者：智慧的深邃回响",
        summary: "你拥有极强的洞察力，善于在纷繁复杂的世界中抽离出本质。你的内心是一个巨大的图书馆，储存着对真理的热望。",
        details: [
          "你倾向于通过观察而非参与来理解世界。",
          "在独处中，你能够获得真正的能量补给。",
          "对无知的恐惧促使你不断深耕专业领域。"
        ],
        mangaPrompts: ["沉静的观察者", "智慧的孤岛", "光影的重叠", "真理的黎明"]
      },
      love: {
        title: "暖愈系：柔和的依恋港湾",
        summary: "你的爱如春雨般润物无声，在关系中你提供了极强的情绪价值。你是那个能让对方感到彻底放松的避风港。",
        details: [
          "你擅长捕捉伴侣微小的情绪波动。",
          "共情能力是你在亲密关系中的超能力。",
          "有时会因为过度照顾对方而忽略了自我的需求。"
        ],
        mangaPrompts: ["温暖的拥抱", "流动的光影", "盛开的心墙", "永恒的默契"]
      },
      boundary: {
        title: "边界诗人：优雅的距离掌控",
        summary: "你不仅懂得如何建立自我的围墙，更懂得如何开一扇恰到好处的窗。你的人际关系既不疏离也不压迫，充满知性魅力。",
        details: [
          "你有清晰的拒绝底线，这让你感到自由。",
          "不轻易介入他人的因果，保护了自己的内在平衡。",
          "在社交中，你总是那个掌握节奏的人。"
        ],
        mangaPrompts: ["清澈的边界", "独立的树影", "呼吸的节奏", "自我的宇宙"]
      }
    };

    setResult(mockResults[selectedCategory!]);
    setCurrentView(View.Result);
  };

  const saveAsImage = async () => {
    const node = document.getElementById('result-card');
    if (!node) return;
    setIsGeneratingImage(true);
    try {
      const dataUrl = await htmlToImage.toPng(node, { quality: 1, pixelRatio: 2 });
      const link = document.createElement('a');
      link.download = `SoulPalette-${Date.now()}.png`;
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error('Error saving image', err);
    } finally {
      setIsGeneratingImage(false);
    }
  };

  // Views
  const renderHome = () => (
    <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit" className="px-6 py-12">
      <header className="mb-12">
        <h1 className="text-3xl font-serif-sc font-bold mb-2 tracking-wide">SoulPalette</h1>
        <p className="text-[#8C7B6C] text-sm italic">每一抹灵魂，都有其独特的底色。</p>
      </header>

      <div className="space-y-6">
        {TESTS.map((test) => (
          <motion.div
            key={test.id}
            whileTap={{ scale: 0.98 }}
            onClick={() => startConfig(test.id)}
            className={`p-6 rounded-3xl ${test.color} cursor-pointer shadow-sm border border-white/50 relative overflow-hidden group`}
          >
            <div className="absolute top-[-10px] right-[-10px] text-6xl opacity-10 group-hover:rotate-12 transition-transform">
              {test.icon}
            </div>
            <div className="relative z-10">
              <span className="inline-block px-3 py-1 bg-white/40 rounded-full text-xs font-semibold mb-3">推荐测评</span>
              <h2 className="text-xl font-bold mb-2">{test.title}</h2>
              <p className="text-sm opacity-80 leading-relaxed">{test.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );

  const renderConfig = () => (
    <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit" className="px-6 py-12 min-h-screen flex flex-col">
      <button onClick={() => setCurrentView(View.Home)} className="mb-8 text-sm text-[#8C7B6C] flex items-center">
        ← 返回首页
      </button>

      <div className="bg-white rounded-3xl p-8 shadow-sm flex-1 border border-[#F0E6D2]">
        <h2 className="text-2xl font-serif-sc font-bold mb-6">测试配置</h2>
        <p className="text-sm text-[#8C7B6C] mb-8 leading-relaxed">请选择适合你当下的题量。深呼吸，让思绪沉淀，选择最符合你直觉的选项。</p>
        
        <div className="space-y-6">
          <div>
            <label className="block text-xs font-bold uppercase tracking-widest text-[#B5A493] mb-3">预设题量</label>
            <div className="grid grid-cols-3 gap-3">
              {['10', '20', '50'].map((n) => (
                <button
                  key={n}
                  onClick={() => setCustomQuestionCount(n)}
                  className={`py-3 rounded-2xl border transition-all ${customQuestionCount === n ? 'bg-[#5A4D41] text-white border-[#5A4D41]' : 'border-[#F0E6D2] text-[#8C7B6C]'}`}
                >
                  {n}题
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-widest text-[#B5A493] mb-3">手动输入 (1-99)</label>
            <input
              type="number"
              value={customQuestionCount}
              onChange={(e) => setCustomQuestionCount(e.target.value)}
              className="w-full bg-[#FDFBF7] border border-[#F0E6D2] rounded-2xl py-4 px-6 text-lg focus:outline-none focus:ring-2 focus:ring-[#5A4D41]/20"
              placeholder="请输入题目数量"
            />
          </div>
        </div>

        <div className="mt-12">
          <button
            onClick={startQuiz}
            className="w-full bg-[#5A4D41] text-white py-5 rounded-2xl font-bold shadow-lg shadow-[#5A4D41]/20 active:scale-95 transition-transform"
          >
            开启测评之旅
          </button>
        </div>
      </div>
    </motion.div>
  );

  const renderQuiz = () => {
    if (!quizState) return null;
    const currentQ = quizState.questions[quizState.currentIndex];
    const progress = ((quizState.currentIndex + 1) / quizState.totalQuestions) * 100;

    return (
      <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit" className="px-6 py-8 min-h-screen flex flex-col">
        <div className="flex justify-between items-center mb-6">
          <button 
            onClick={() => {
              if (quizState.currentIndex > 0) {
                setQuizState({ ...quizState, currentIndex: quizState.currentIndex - 1 });
              } else {
                setCurrentView(View.Home);
              }
            }}
            className="text-sm text-[#8C7B6C]"
          >
            {quizState.currentIndex > 0 ? '← 上一题' : '✕ 退出测试'}
          </button>
          <span className="text-xs font-bold text-[#B5A493]">{quizState.currentIndex + 1} / {quizState.totalQuestions}</span>
        </div>

        <div className="w-full h-1 bg-[#F0E6D2] rounded-full overflow-hidden mb-12">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            className="h-full bg-[#5A4D41]"
          />
        </div>

        <div className="flex-1 flex flex-col justify-center">
          <motion.h2 
            key={currentQ.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-2xl font-serif-sc font-bold mb-10 leading-snug text-[#4A3F35]"
          >
            {currentQ.text}
          </motion.h2>

          <div className="space-y-4">
            {currentQ.options.map((option, idx) => (
              <motion.button
                key={option.id}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleAnswer(option.id)}
                className="w-full text-left p-6 rounded-3xl bg-white border border-[#F0E6D2] shadow-sm hover:border-[#5A4D41] transition-colors flex items-center group"
              >
                <span className="w-8 h-8 rounded-full border border-[#F0E6D2] flex items-center justify-center mr-4 text-xs font-bold text-[#B5A493] group-hover:bg-[#5A4D41] group-hover:text-white group-hover:border-transparent transition-all">
                  {String.fromCharCode(65 + idx)}
                </span>
                <span className="flex-1 text-[#5A4D41] font-medium">{option.text}</span>
              </motion.button>
            ))}
          </div>
        </div>
      </motion.div>
    );
  };

  const renderResult = () => {
    if (!result) return null;

    return (
      <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit" className="px-6 py-8 pb-24">
        <div id="result-card" className="bg-[#FDFBF7] p-8 rounded-3xl border border-[#F0E6D2] shadow-sm space-y-8">
          <header className="text-center">
            <span className="inline-block px-4 py-1 bg-[#5A4D41] text-white rounded-full text-[10px] tracking-widest font-bold uppercase mb-4">
              SoulPalette Result
            </span>
            <h1 className="text-2xl font-serif-sc font-bold text-[#5A4D41] mb-2">{result.title}</h1>
            <div className="h-px w-12 bg-[#5A4D41] mx-auto opacity-20" />
          </header>

          <div className="grid grid-cols-2 gap-3">
            {result.mangaPrompts.map((prompt, idx) => (
              <MangaPanel key={idx} index={idx} title={prompt} />
            ))}
          </div>

          <div className="space-y-6">
            <section>
              <h3 className="text-xs font-bold uppercase tracking-widest text-[#B5A493] mb-3">结果概述</h3>
              <p className="text-[#5A4D41] leading-relaxed text-sm bg-white/50 p-4 rounded-2xl italic border border-[#F0E6D2]">
                "{result.summary}"
              </p>
            </section>

            <section>
              <h3 className="text-xs font-bold uppercase tracking-widest text-[#B5A493] mb-3">深度解析</h3>
              <ul className="space-y-4">
                {result.details.map((detail, idx) => (
                  <li key={idx} className="flex items-start text-sm text-[#6B5B4E]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#B5A493] mt-1.5 mr-3 flex-shrink-0" />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <footer className="pt-8 text-center">
            <p className="text-[10px] text-[#B5A493] font-serif-sc italic">SoulPalette • 遇见更深处的自己</p>
          </footer>
        </div>

        <div className="fixed bottom-6 left-6 right-6 flex space-x-3">
          <button
            onClick={() => setCurrentView(View.Home)}
            className="flex-1 bg-white border border-[#F0E6D2] text-[#8C7B6C] py-4 rounded-2xl font-bold shadow-sm active:scale-95 transition-transform"
          >
            返回首页
          </button>
          <button
            onClick={saveAsImage}
            disabled={isGeneratingImage}
            className="flex-[2] bg-[#5A4D41] text-white py-4 rounded-2xl font-bold shadow-lg shadow-[#5A4D41]/20 active:scale-95 transition-transform flex items-center justify-center disabled:opacity-50"
          >
            {isGeneratingImage ? (
              <span className="inline-block animate-spin mr-2">◌</span>
            ) : (
              <span className="mr-2">📥</span>
            )}
            保存长图分享
          </button>
        </div>
      </motion.div>
    );
  };

  return (
    <div className="max-w-md mx-auto min-h-screen relative bg-[#FDFBF7]">
      <AnimatePresence mode="wait">
        {currentView === View.Home && renderHome()}
        {currentView === View.Config && renderConfig()}
        {currentView === View.Quiz && renderQuiz()}
        {currentView === View.Result && renderResult()}
      </AnimatePresence>
    </div>
  );
};

export default App;
