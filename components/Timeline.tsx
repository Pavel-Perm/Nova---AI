
import React from 'react';
import { Scene, GenerationStatus } from '../types';

interface Props {
  scenes: Scene[];
  activeSceneIndex: number;
  onSceneSelect: (index: number) => void;
}

export const Timeline: React.FC<Props> = ({ scenes, activeSceneIndex, onSceneSelect }) => {
  return (
    <div className="w-full bg-slate-900/50 border-t border-slate-800 p-4 overflow-x-auto">
      <div className="flex gap-4 min-w-max pb-2">
        {scenes.map((scene, idx) => (
          <button
            key={scene.id}
            onClick={() => onSceneSelect(idx)}
            className={`relative w-48 h-28 rounded-lg overflow-hidden border-2 transition-all ${
              activeSceneIndex === idx ? 'border-sky-500 scale-105 shadow-lg shadow-sky-500/20' : 'border-slate-700 opacity-70 hover:opacity-100'
            }`}
          >
            {scene.imageUrl ? (
              <img src={scene.imageUrl} alt={`Scene ${idx + 1}`} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full bg-slate-800 flex items-center justify-center">
                <span className="text-slate-500 text-xs">Ожидание ассета</span>
              </div>
            )}
            
            <div className="absolute inset-0 bg-black/40 flex flex-col justify-end p-2">
              <div className="flex justify-between items-center text-[10px] text-white">
                <span className="font-bold">Сцена {idx + 1}</span>
                <span>{scene.duration}с</span>
              </div>
              <div className="w-full h-1 bg-slate-700 rounded-full mt-1 overflow-hidden">
                <div 
                  className={`h-full ${scene.status === GenerationStatus.COMPLETED ? 'bg-green-500' : 'bg-sky-500 animate-pulse'}`}
                  style={{ width: `${scene.progress}%` }}
                />
              </div>
            </div>

            {scene.status === GenerationStatus.PROCESSING && (
              <div className="absolute top-2 right-2">
                <div className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              </div>
            )}
          </button>
        ))}
      </div>
    </div>
  );
};
