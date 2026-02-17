
import React from 'react';
import { Scene, GenerationStatus } from '../types';

interface Props {
  scene: Scene;
  onUpdate: (id: string, updates: Partial<Scene>) => void;
  onGenerateImage: (scene: Scene) => void;
  onGenerateAudio: (scene: Scene) => void;
  onGenerateVideo: (scene: Scene) => void;
}

export const SceneDetail: React.FC<Props> = ({ scene, onUpdate, onGenerateImage, onGenerateAudio, onGenerateVideo }) => {
  return (
    <div className="flex-1 p-8 overflow-y-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Панель предпросмотра */}
        <div className="space-y-6">
          <div className="aspect-video glass rounded-2xl overflow-hidden relative shadow-2xl">
            {scene.videoUrl ? (
              <video src={scene.videoUrl} controls className="w-full h-full object-cover" />
            ) : scene.imageUrl ? (
              <img src={scene.imageUrl} alt="Предпросмотр сцены" className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center text-slate-500 bg-slate-900">
                <svg className="w-16 h-16 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <p>Предпросмотр недоступен</p>
              </div>
            )}
          </div>

          <div className="grid grid-cols-3 gap-4">
            <button
              onClick={() => onGenerateImage(scene)}
              disabled={scene.status === GenerationStatus.PROCESSING}
              className="glass p-3 rounded-xl text-center hover:bg-slate-700 transition-colors flex flex-col items-center gap-2 group"
            >
              <div className="w-10 h-10 rounded-full bg-sky-500/20 flex items-center justify-center group-hover:bg-sky-500 group-hover:text-white transition-all">
                 📸
              </div>
              <span className="text-xs font-medium uppercase tracking-tight">Создать Фото</span>
            </button>
            <button
              onClick={() => onGenerateAudio(scene)}
              disabled={scene.status === GenerationStatus.PROCESSING}
              className="glass p-3 rounded-xl text-center hover:bg-slate-700 transition-colors flex flex-col items-center gap-2 group"
            >
              <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center group-hover:bg-purple-500 group-hover:text-white transition-all">
                🎙️
              </div>
              <span className="text-xs font-medium uppercase tracking-tight">Создать Голос</span>
            </button>
            <button
              onClick={() => onGenerateVideo(scene)}
              disabled={scene.status === GenerationStatus.PROCESSING || !scene.imageUrl}
              className="glass p-3 rounded-xl text-center hover:bg-slate-700 transition-colors flex flex-col items-center gap-2 group disabled:opacity-30"
            >
              <div className="w-10 h-10 rounded-full bg-indigo-500/20 flex items-center justify-center group-hover:bg-indigo-500 group-hover:text-white transition-all">
                🎬
              </div>
              <span className="text-xs font-medium uppercase tracking-tight">Создать Видео</span>
            </button>
          </div>
          
          {scene.audioUrl && (
             <div className="glass p-4 rounded-xl flex items-center gap-4">
               <span className="text-xs text-slate-400">Озвучка готова</span>
               <audio controls src={scene.audioUrl} className="h-8 flex-1" />
             </div>
          )}
        </div>

        {/* Панель конфигурации */}
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-slate-400 mb-2">Текст озвучки</label>
            <textarea
              value={scene.script}
              onChange={(e) => onUpdate(scene.id, { script: e.target.value })}
              className="w-full h-32 bg-slate-800 border border-slate-700 rounded-xl p-4 focus:ring-2 focus:ring-sky-500 outline-none transition-all resize-none text-sm"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-400 mb-2">Визуальный промпт (English рекомендуем)</label>
            <textarea
              value={scene.visualPrompt}
              onChange={(e) => onUpdate(scene.id, { visualPrompt: e.target.value })}
              className="w-full h-32 bg-slate-800 border border-slate-700 rounded-xl p-4 focus:ring-2 focus:ring-sky-500 outline-none transition-all resize-none text-sm"
            />
          </div>

          <div className="flex gap-4">
             <div className="flex-1">
                <label className="block text-sm font-semibold text-slate-400 mb-2">Длительность (сек)</label>
                <input 
                  type="number"
                  value={scene.duration}
                  onChange={(e) => onUpdate(scene.id, { duration: Number(e.target.value) })}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-sm"
                />
             </div>
             <div className="flex-1 flex items-end">
                <button 
                  onClick={() => onGenerateImage(scene)}
                  className="w-full bg-slate-800 hover:bg-slate-700 border border-slate-600 rounded-lg px-4 py-2 text-sm transition-colors"
                >
                  Обновить ассеты
                </button>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};
