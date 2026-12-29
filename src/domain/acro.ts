import { Box3, Quaternion, Ray, Vector3 } from 'three';
export const gates=Array.from({length:6},(_,i)=>({x:i%2?8:0,z:-i*14}));
const boxes=gates.flatMap(g=>[[-2.5,2.5,.25,5],[2.5,2.5,.25,5],[0,5,5.25,.25]].map(([x,y,w,h])=>new Box3(new Vector3(g.x+x-w/2-.18,y-h/2-.18,g.z-.33),new Vector3(g.x+x+w/2+.18,y+h/2+.18,g.z+.33))));
export function hitGate(a:Vector3,b:Vector3){const d=b.clone().sub(a),len=d.length();return boxes.some(box=>{if(box.containsPoint(a)||box.containsPoint(b))return true;if(!len)return false;const hit=new Ray(a,d.clone().normalize()).intersectBox(box,new Vector3());return !!hit&&hit.distanceTo(a)<=len;});}
export const newFlight=()=>({p:new Vector3(0,.2,12),v:new Vector3(),q:new Quaternion(),rate:new Vector3(),motor:0,crashed:false});
export type AcroState=ReturnType<typeof newFlight>;
export function stepAcro(s:AcroState,input:number[],armed:boolean,dt:number){
 if(s.crashed)return;
 const expo=(v:number)=> (v*.65+v*v*v*.35)*5;
 const target=new Vector3(-expo(input[1]),-expo(input[3]),-expo(input[0]));
 s.rate.lerp(armed?target:new Vector3(),1-Math.exp(-dt*30));
 const speed=s.rate.length();if(speed)s.q.multiply(new Quaternion().setFromAxisAngle(s.rate.clone().normalize(),speed*dt)).normalize();
 s.motor+=((armed?Math.max(0,Math.min(1,input[2])):0)-s.motor)*(1-Math.exp(-dt/ .045));
 const acceleration=new Vector3(0,s.motor*32,0).applyQuaternion(s.q).add(new Vector3(0,-9.81,0)).addScaledVector(s.v,-.16);
 const previous=s.p.clone();s.v.addScaledVector(acceleration,dt);s.p.addScaledVector(s.v,dt);
 if(hitGate(previous,s.p)||(s.p.y<.18&&s.v.length()>2)||Math.abs(s.p.x)>100||Math.abs(s.p.z)>100){s.crashed=true;s.v.set(0,0,0);s.motor=0;}
 if(s.p.y<.18){s.p.y=.18;s.v.y=Math.max(0,s.v.y);}
}
