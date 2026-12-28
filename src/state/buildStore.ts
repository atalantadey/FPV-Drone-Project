import { create } from 'zustand';
import { defaultBuild } from '../domain/schema';
import type { BuildState, BuildStyle, PowerSystem, VideoSystem } from '../domain/schema';
type BuildActions = { setStyle: (style: BuildStyle) => void; setCells: (cells: PowerSystem) => void; setVideo: (video: VideoSystem) => void; setPreset: (preset: BuildState['preset']) => void; setPart: (category: keyof BuildState['selectedParts'], id: string) => void; toggleMode: () => void; toggleTheme: () => void; };
export const useBuildStore = create<BuildState & BuildActions>((set) => ({ ...defaultBuild, setStyle: style => set({ style }), setCells: cells => set({ cells }), setVideo: video => set({ video }), setPreset: preset => set({ preset }), setPart: (category, id) => set(s => ({ selectedParts: { ...s.selectedParts, [category]: id } })), toggleMode: () => set(s => ({ beginnerMode: !s.beginnerMode })), toggleTheme: () => set(s => ({ theme: s.theme === 'dark' ? 'light' : 'dark' })) }));
