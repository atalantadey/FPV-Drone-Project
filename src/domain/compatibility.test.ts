import { describe, expect, it } from 'vitest';
import { calculateMetrics, evaluateCompatibility } from './compatibility';
import { defaultBuild } from './schema';
import { parts } from '../data/parts';
const byId = (id: string) => parts.find(p => p.id === id)!;
describe('compatibility engine', () => { it('flags a 6S battery mismatch', () => { const b = { ...defaultBuild, cells: 4 as const }; const messages = evaluateCompatibility(b, { battery: byId('battery-6s-generic') }); expect(messages.some(m => m.level === 'error')).toBe(true); }); it('calculates four-motor thrust', () => { const metrics = calculateMetrics({ motors: byId('motor-2207-generic') }); expect(metrics.thrustG).toBe(7600); }); });
