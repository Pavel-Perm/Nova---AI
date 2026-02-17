
import React, { useState } from 'react';

interface Props {
  onProcess: (text: string) => void;
  isProcessing: boolean;
}

export const ScenarioInput: React.FC<Props> = ({ onProcess, isProcessing }) => {
  const [text, setText] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim()) {
      onProcess(text);
    }
  };

  const suggestions = [
    "Документальный фильм о футуристической колонии на Марсе, где жизнь вращается вокруг переработки воды.",
    "Рекламный ролик для нового элитного туристического агентства, специализирующегося на глубоководных отелях.",
    "Обучающее видео, объясняющее работу квантовых компьютеров с помощью простых метафор."
  ];

  return (
    <div className="w-full max-w-4xl mx-auto p-6 glass rounded-2xl">
      <h2 className="text-2xl font-bold mb-4 font-heading text-sky-400">Опишите ваше видео</h2>
      <form onSubmit={handleSubmit}>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Введите ваш сценарий или краткое описание видео, которое вы хотите создать..."
          className="w-full h-40 bg-slate-900 border border-slate-700 rounded-xl p-4 focus:ring-2 focus:ring-sky-500 outline-none transition-all resize-none"
        />
        
        <div className="mt-4 flex flex-wrap gap-2">
          {suggestions.map((s, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setText(s)}
              className="text-xs bg-slate-800 hover:bg-slate-700 text-slate-400 py-1 px-3 rounded-full transition-colors"
            >
              {s.substring(0, 45)}...
            </button>
          ))}
        </div>

        <button
          disabled={isProcessing || !text.trim()}
          type="submit"
          className="w-full mt-6 bg-gradient-to-r from-sky-500 to-indigo-600 hover:from-sky-400 hover:to-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed py-3 rounded-xl font-semibold text-white transition-all flex items-center justify-center gap-2"
        >
          {isProcessing ? (
            <>
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              Анализ сценария...
            </>
          ) : (
            'Создать концепцию видео'
          )}
        </button>
      </form>
    </div>
  );
};
