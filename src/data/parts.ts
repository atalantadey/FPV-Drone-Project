import type { PartSpec } from '../domain/schema';
// Phase 1 seed data is intentionally a schema fixture, not a purchase catalogue.
// Product claims and links must be verified before this becomes user-facing commerce data.
export const parts: PartSpec[] = [
  { id: 'frame-5in-generic', category: 'frame', name: '5-inch freestyle frame', brand: 'Needs verification', price: 0, currency: 'USD', weightG: 120, verified: false, mounting: ['30.5x30.5'], notes: 'Placeholder schema fixture; source required.' },
  { id: 'motor-2207-generic', category: 'motors', name: '2207 motor set', brand: 'Needs verification', price: 0, currency: 'USD', weightG: 120, verified: false, kv: 1750, thrustG: 1900, notes: 'Placeholder schema fixture; KV and thrust curve required.' },
  { id: 'motor-1950-generic', category: 'motors', name: '2207 high-KV motor set', brand: 'Needs verification', price: 0, currency: 'USD', weightG: 120, verified: false, kv: 1950, thrustG: 1800, notes: 'Placeholder schema fixture; KV and thrust curve required.' },
  { id: 'fc-30x30-generic', category: 'fc', name: '30.5 × 30.5 flight controller', brand: 'Needs verification', price: 0, currency: 'USD', weightG: 8, verified: false, mounting: ['30.5x30.5'], uartCount: 3, becVoltage: 5, becCurrentA: 2 },
  { id: 'esc-45a-generic', category: 'esc', name: '45A 4-in-1 ESC', brand: 'Needs verification', price: 0, currency: 'USD', weightG: 38, verified: false, mounting: ['30.5x30.5'], maxCurrentA: 45, cells: [4, 6] },
  { id: 'battery-6s-generic', category: 'battery', name: '6S 1300mAh LiPo', brand: 'Needs verification', price: 0, currency: 'USD', weightG: 215, verified: false, cells: [6], connector: 'XT60' },
];
