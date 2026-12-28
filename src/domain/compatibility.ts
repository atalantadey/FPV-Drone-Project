import type { BuildState, PartCategory, PartSpec } from './schema';
export type WarningLevel = 'error' | 'warning' | 'info';
export interface CompatibilityMessage { level: WarningLevel; title: string; detail: string; }
export interface BuildMetrics { cost: number; weightG: number; thrustG: number; thrustToWeight: number; unverified: number; }
export function evaluateCompatibility(build: BuildState, selected: Partial<Record<PartCategory, PartSpec>>): CompatibilityMessage[] {
  const out: CompatibilityMessage[] = [];
  const motor = selected.motors; const esc = selected.esc; const battery = selected.battery;
  if (motor?.kv && ((build.cells === 6 && motor.kv > 1900) || (build.cells === 4 && motor.kv < 1700))) out.push({ level: 'warning', title: 'KV may not suit this battery', detail: `${motor.kv}KV on ${build.cells}S can make the powertrain run outside the intended range. Verify the motor maker’s cell recommendation.` });
  if (battery?.cells && !battery.cells.includes(build.cells)) out.push({ level: 'error', title: 'Battery cell count mismatch', detail: `This battery is not listed for ${build.cells}S. Do not connect it until the voltage rating is verified.` });
  if (motor?.thrustG && esc?.maxCurrentA && esc.maxCurrentA < 35) out.push({ level: 'warning', title: 'Check ESC current headroom', detail: `The ESC is rated ${esc.maxCurrentA}A. Confirm motor peak current and leave a safety margin before flying.` });
  const frame = selected.frame; const fc = selected.fc;
  if (frame?.mounting && fc?.mounting && !frame.mounting.some(m => fc.mounting?.includes(m))) out.push({ level: 'error', title: 'Mounting pattern mismatch', detail: 'The selected frame and flight controller do not share a listed mounting pattern.' });
  if (Object.values(selected).some(p => p && !p.verified)) out.push({ level: 'info', title: 'Some specifications need verification', detail: 'Placeholder or unverified parts are excluded from confidence claims. Check the manufacturer datasheet before purchasing.' });
  if (!selected.frame || !selected.motors || !selected.esc || !selected.battery) out.push({ level: 'info', title: 'Complete the powertrain', detail: 'Select a frame, motors, ESC and battery to calculate a meaningful thrust-to-weight estimate.' });
  return out;
}
export function calculateMetrics(selected: Partial<Record<PartCategory, PartSpec>>): BuildMetrics { const chosen = Object.values(selected).filter(Boolean) as PartSpec[]; const weightG = chosen.reduce((n, p) => n + (p.weightG ?? 0), 0); const motor = selected.motors; const thrustG = motor?.thrustG ? motor.thrustG * 4 : 0; return { cost: chosen.reduce((n, p) => n + p.price, 0), weightG, thrustG, thrustToWeight: weightG ? thrustG / weightG : 0, unverified: chosen.filter(p => !p.verified).length }; }
