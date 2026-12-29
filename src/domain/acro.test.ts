import {it,expect} from 'vitest';
import {Vector3} from 'three';
import {hitGate,newFlight,stepAcro} from './acro';
it('sweeps through a gate post without tunnelling',()=>{expect(hitGate(new Vector3(2.5,2,4),new Vector3(2.5,2,-4))).toBe(true);expect(hitGate(new Vector3(0,2,4),new Vector3(0,2,-4))).toBe(false);});
it('retains attitude after releasing roll',()=>{const s=newFlight();s.p.y=100;for(let i=0;i<30;i++)stepAcro(s,[.3,0,.31,0],true,1/120);const angle=s.q.angleTo(newFlight().q);for(let i=0;i<120;i++)stepAcro(s,[0,0,.31,0],true,1/120);expect(s.q.angleTo(newFlight().q)).toBeGreaterThanOrEqual(angle);});
it('latches crash and resets all motion',()=>{const s=newFlight();s.p.set(2.5,2,1);s.v.z=-100;stepAcro(s,[0,0,0,0],true,.02);expect(s.crashed).toBe(true);const reset=newFlight();expect(reset.crashed).toBe(false);expect(reset.v.length()).toBe(0);});
