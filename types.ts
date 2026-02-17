
export enum GenerationStatus {
  IDLE = 'IDLE',
  PROCESSING = 'PROCESSING',
  COMPLETED = 'COMPLETED',
  FAILED = 'FAILED'
}

export interface Scene {
  id: string;
  order: number;
  script: string;
  visualPrompt: string;
  duration: number; // in seconds
  imageUrl?: string;
  audioUrl?: string;
  videoUrl?: string;
  status: GenerationStatus;
  progress: number;
}

export interface VideoProject {
  id: string;
  title: string;
  description: string;
  scenes: Scene[];
  aspectRatio: '16:9' | '9:16' | '1:1';
  style: string;
  createdAt: number;
}

export interface VideoGenerationConfig {
  resolution: '720p' | '1080p';
  aspectRatio: '16:9' | '9:16' | '1:1';
  voice: 'Zephyr' | 'Puck' | 'Charon' | 'Kore' | 'Fenrir';
}
