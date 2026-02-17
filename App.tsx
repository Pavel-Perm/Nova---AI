
import React, { useState, useEffect, useCallback } from 'react';
import { GenerationStatus, Scene, VideoProject, VideoGenerationConfig } from './types';
import { breakdownScenario, generateSceneImage, generateSceneAudio, generateSceneVideo } from './services/geminiService';
import { ScenarioInput } from './components/ScenarioInput';
import { Timeline } from './components/Timeline';
import { SceneDetail } from './components/SceneDetail';

const App: React.FC = () => {
  const [project, setProject] = useState<VideoProject | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [activeSceneIndex, setActiveSceneIndex] = useState(0);
  const [config, setConfig] = useState<VideoGenerationConfig>({
    resolution: '1080p',
    aspectRatio: '16:9',
    voice: 'Kore'
  });
  const [showKeyPicker, setShowKeyPicker] = useState(false);

  // Проверка ключа для моделей Veo
  useEffect(() => {
    const checkKey = async () => {
      if (typeof window.aistudio !== 'undefined') {
        const hasKey = await window.aistudio.hasSelectedApiKey();
        setShowKeyPicker(!hasKey);
      }
    };
    checkKey();
  }, []);

  const handleSelectKey = async () => {
    if (typeof window.aistudio !== 'undefined') {
      await window.aistudio.openSelectKey();
      setShowKeyPicker(false);
    }
  };

  const handleScenarioSubmit = async (text: string) => {
    setIsAnalyzing(true);
    try {
      const breakdown = await breakdownScenario(text);
      const scenes: Scene[] = breakdown.map((b, idx) => ({
        id: crypto.randomUUID(),
        order: idx,
        script: b.script || '',
        visualPrompt: b.visualPrompt || '',
        duration: b.duration || 5,
        status: GenerationStatus.IDLE,
        progress: 0
      }));

      setProject({
        id: crypto.randomUUID(),
        title: "Новый проект",
        description: text,
        scenes,
        aspectRatio: config.aspectRatio,
        style: "Realistic Cinematic",
        createdAt: Date.now()
      });
      setActiveSceneIndex(0);
    } catch (err) {
      console.error(err);
      alert("Не удалось проанализировать сценарий. Пожалуйста, попробуйте еще раз.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const updateScene = (id: string, updates: Partial<Scene>) => {
    if (!project) return;
    setProject({
      ...project,
      scenes: project.scenes.map(s => s.id === id ? { ...s, ...updates } : s)
    });
  };

  const handleGenerateImage = async (scene: Scene) => {
    updateScene(scene.id, { status: GenerationStatus.PROCESSING, progress: 10 });
    try {
      const imageUrl = await generateSceneImage(scene.visualPrompt, config.aspectRatio);
      updateScene(scene.id, { 
        imageUrl, 
        status: GenerationStatus.IDLE, 
        progress: 50 
      });
    } catch (err) {
      console.error(err);
      updateScene(scene.id, { status: GenerationStatus.FAILED });
    }
  };

  const handleGenerateAudio = async (scene: Scene) => {
    updateScene(scene.id, { status: GenerationStatus.PROCESSING, progress: 30 });
    try {
      const audioBase64 = await generateSceneAudio(scene.script, config.voice);
      const audioUrl = `data:audio/pcm;base64,${audioBase64}`;
      updateScene(scene.id, { 
        audioUrl, 
        status: GenerationStatus.IDLE, 
        progress: 70 
      });
    } catch (err) {
      console.error(err);
      updateScene(scene.id, { status: GenerationStatus.FAILED });
    }
  };

  const handleGenerateVideo = async (scene: Scene) => {
    if (!scene.imageUrl) {
      alert("Сначала создайте изображение!");
      return;
    }
    updateScene(scene.id, { status: GenerationStatus.PROCESSING, progress: 50 });
    try {
      const videoUrl = await generateSceneVideo(scene.visualPrompt, scene.imageUrl, config.aspectRatio);
      updateScene(scene.id, { 
        videoUrl, 
        status: GenerationStatus.COMPLETED, 
        progress: 100 
      });
    } catch (err) {
      console.error(err);
      if (err instanceof Error && err.message.includes("Requested entity was not found")) {
        setShowKeyPicker(true);
      }
      updateScene(scene.id, { status: GenerationStatus.FAILED });
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Шапка */}
      <header className="h-16 glass flex items-center justify-between px-8 z-10 sticky top-0">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-sky-500 rounded-lg flex items-center justify-center font-bold text-white shadow-lg shadow-sky-500/20">N</div>
          <h1 className="text-xl font-bold font-heading">Nova <span className="text-sky-400 font-light">Producer</span></h1>
        </div>
        
        <div className="flex items-center gap-4">
          {showKeyPicker && (
             <button 
              onClick={handleSelectKey}
              className="text-xs bg-amber-500/10 text-amber-500 border border-amber-500/20 py-1 px-3 rounded-full hover:bg-amber-500 hover:text-white transition-all"
             >
               ⚠️ Установите платежный ключ
             </button>
          )}
          <div className="flex bg-slate-800 rounded-lg p-1">
             {(['16:9', '9:16', '1:1'] as const).map(ratio => (
               <button
                 key={ratio}
                 onClick={() => setConfig({ ...config, aspectRatio: ratio })}
                 className={`px-3 py-1 rounded text-xs transition-all ${config.aspectRatio === ratio ? 'bg-sky-500 text-white' : 'text-slate-400 hover:text-white'}`}
               >
                 {ratio}
               </button>
             ))}
          </div>
          <button className="bg-sky-600 hover:bg-sky-500 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-all">
            Экспорт видео
          </button>
        </div>
      </header>

      <main className="flex-1 flex flex-col bg-slate-950 overflow-hidden">
        {!project ? (
          <div className="flex-1 flex flex-col items-center justify-center p-8">
            <div className="text-center mb-12">
              <h2 className="text-5xl font-extrabold mb-4 font-heading gradient-text">Создавайте кино из текста с ИИ</h2>
              <p className="text-slate-400 text-lg max-w-2xl mx-auto">
                Превратите ваши сценарии в профессиональные видеоклипы с ИИ-изображениями, естественной озвучкой и реалистичным движением.
              </p>
            </div>
            <ScenarioInput onProcess={handleScenarioSubmit} isProcessing={isAnalyzing} />
          </div>
        ) : (
          <>
            <SceneDetail 
              scene={project.scenes[activeSceneIndex]} 
              onUpdate={updateScene}
              onGenerateImage={handleGenerateImage}
              onGenerateAudio={handleGenerateAudio}
              onGenerateVideo={handleGenerateVideo}
            />
            <Timeline 
              scenes={project.scenes} 
              activeSceneIndex={activeSceneIndex} 
              onSceneSelect={setActiveSceneIndex} 
            />
          </>
        )}
      </main>

      {/* Подвал */}
      <footer className="h-10 bg-slate-900 border-t border-slate-800 px-6 flex items-center justify-between text-[10px] text-slate-500">
        <div className="flex gap-4">
          <span>Движок: Gemini 3 Flash / 2.5 Flash</span>
          <span>Статус: {isAnalyzing ? 'Анализ...' : 'Готово'}</span>
        </div>
        <div>
          &copy; 2024 Nova AI Systems - Оплата: <a href="https://ai.google.dev/gemini-api/docs/billing" target="_blank" className="underline hover:text-sky-400">Документация</a>
        </div>
      </footer>
    </div>
  );
};

export default App;
