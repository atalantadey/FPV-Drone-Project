export type BuildStyle = 'freestyle' | 'racing' | 'cinematic' | 'long-range';
export type VideoSystem = 'analog' | 'dji' | 'walksnail' | 'hdzero';
export type PowerSystem = 4 | 6;
export type PartCategory = 'frame' | 'motors' | 'props' | 'fc' | 'esc' | 'vtx' | 'camera' | 'receiver' | 'battery' | 'radio' | 'goggles' | 'tools';

export interface PartSpec { id: string; category: PartCategory; name: string; brand: string; price: number; currency: 'USD' | 'INR'; weightG?: number; verified: boolean; sourceUrl?: string; lastChecked?: string; notes?: string; cells?: PowerSystem[]; kv?: number; maxCurrentA?: number; mounting?: string[]; becVoltage?: number; becCurrentA?: number; uartCount?: number; connector?: string; thrustG?: number; }
export interface BuildState { name: string; style: BuildStyle; cells: PowerSystem; video: VideoSystem; preset: 'budget' | 'mid' | 'premium'; selectedParts: Partial<Record<PartCategory, string>>; beginnerMode: boolean; theme: 'dark' | 'light'; }
export const flowSteps = ['Choose', 'Assemble', 'Wire', 'Test', 'Calibrate', 'Fly'] as const;
export const defaultBuild: BuildState = { name: 'Untitled 5-inch', style: 'freestyle', cells: 6, video: 'dji', preset: 'mid', selectedParts: {}, beginnerMode: true, theme: 'dark' };
