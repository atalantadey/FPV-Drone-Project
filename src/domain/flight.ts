export type FlightMode = 'acro' | 'angle' | 'horizon';
export interface FlightInput { roll: number; pitch: number; throttle: number; yaw: number; }
export interface FlightState { x: number; y: number; z: number; vx: number; vy: number; vz: number; heading: number; armed: boolean; }
export const initialFlight: FlightState = { x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, heading: 0, armed: false };
export function stepFlight(state: FlightState, input: FlightInput, dt: number, mode: FlightMode): FlightState {
  if (!state.armed) return { ...state, vx: state.vx * 0.8, vy: state.vy * 0.8, vz: state.vz * 0.8 };
  const thrust = Math.max(0, input.throttle) * 18 - 9.81;
  const forward = mode === 'angle' ? input.pitch * 5 : input.pitch * 8;
  const lateral = mode === 'angle' ? input.roll * 5 : input.roll * 8;
  const drag = Math.pow(0.985, dt * 60);
  const vx = (state.vx + lateral * dt) * drag; const vy = (state.vy + forward * dt) * drag; const vz = (state.vz + thrust * dt) * drag;
  return { ...state, x: state.x + vx * dt, y: Math.max(0, state.y + vz * dt), z: state.z + vy * dt, vx, vy, vz, heading: state.heading + input.yaw * dt * 2 };
}
export function normalizeAxis(value: number, min = -1, max = 1, deadband = 0.05, invert = false) { const n = Math.max(-1, Math.min(1, ((value - min) / (max - min)) * 2 - 1)); const d = Math.abs(n) < deadband ? 0 : Math.sign(n) * ((Math.abs(n) - deadband) / (1 - deadband)); return invert ? -d : d; }
