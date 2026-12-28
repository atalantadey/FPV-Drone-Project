import { Canvas, useFrame } from '@react-three/fiber';
import { useEffect, useRef, useState } from 'react';
import { Euler, Quaternion, Vector3 } from 'three';

function Flight({armed, keys, report}:{armed:boolean;keys:Set<string>;report:(s:string)=>void}) {
  const position=useRef(new Vector3(0,1.2,12)), velocity=useRef(new Vector3());
  const yaw=useRef(0), accumulator=useRef(0), tick=useRef(0);
  useFrame(({camera},delta)=>{
    accumulator.current+=Math.min(delta,.1);
    while(accumulator.current>=1/120){
      const dt=1/120; accumulator.current-=dt;
      if(armed){
        yaw.current+=((keys.has('q')?1:0)-(keys.has('e')?1:0))*dt*1.5;
        const input=new Vector3((keys.has('d')?1:0)-(keys.has('a')?1:0),0,(keys.has('s')?1:0)-(keys.has('w')?1:0)).applyAxisAngle(new Vector3(0,1,0),yaw.current);
        velocity.current.addScaledVector(input,dt*9);
        velocity.current.y+=((keys.has('shift')?1:0)-(keys.has('control')?1:0))*dt*8;
        velocity.current.multiplyScalar(Math.exp(-dt*.9)); position.current.addScaledVector(velocity.current,dt);
        if(position.current.y<.4){position.current.y=.4;velocity.current.set(0,0,0);}
        position.current.x=Math.max(-95,Math.min(95,position.current.x));position.current.z=Math.max(-95,Math.min(95,position.current.z));
      }
    }
    camera.position.copy(position.current);
    camera.quaternion.slerp(new Quaternion().setFromEuler(new Euler(0,yaw.current,armed?((keys.has('a')?.12:0)-(keys.has('d')?.12:0)):0,'YXZ')),1-Math.exp(-delta*12));
    tick.current+=delta;if(tick.current>.15){report(`ALT ${position.current.y.toFixed(1)} m  •  SPEED ${(velocity.current.length()*3.6).toFixed(0)} km/h`);tick.current=0;}
  });return null;
}
export function Simulator(){
 const [armed,setArmed]=useState(false),[run,setRun]=useState(0),[telemetry,setTelemetry]=useState('ALT 1.2 m • SPEED 0 km/h');const keys=useRef(new Set<string>());
 const reset=()=>{setArmed(false);keys.current.clear();setRun(n=>n+1);};
 useEffect(()=>{const down=(e:KeyboardEvent)=>{if((e.target as HTMLElement).matches('input,select,textarea,button'))return;if([' ','Control','Shift','w','a','s','d','q','e','r'].includes(e.key))e.preventDefault();keys.current.add(e.key.toLowerCase());if(!e.repeat&&e.code==='Space')setArmed(a=>!a);if(!e.repeat&&e.code==='KeyR')reset();};const up=(e:KeyboardEvent)=>keys.current.delete(e.key.toLowerCase());const blur=()=>{keys.current.clear();setArmed(false);};window.addEventListener('keydown',down);window.addEventListener('keyup',up);window.addEventListener('blur',blur);return()=>{window.removeEventListener('keydown',down);window.removeEventListener('keyup',up);window.removeEventListener('blur',blur);};},[]);
 return <section className="simulator"><div className="sim-toolbar"><strong>TRAINING FIELD / FPV</strong><button onClick={()=>setArmed(a=>!a)}>{armed?'Disarm':'Arm'}</button><button onClick={reset}>Reset flight</button></div><div className="flight-viewport" tabIndex={0} aria-label="FPV flight viewport: click to focus keyboard controls"><Canvas camera={{fov:95,near:.05,far:350}} dpr={[1,1.5]}><color attach="background" args={['#92bfd6']}/><fog attach="fog" args={['#92bfd6',65,220]}/><hemisphereLight args={['#e6f5ff','#586746',2]}/><directionalLight position={[30,50,10]} intensity={2}/><mesh rotation={[-Math.PI/2,0,0]}><planeGeometry args={[220,220]}/><meshStandardMaterial color="#527c48"/></mesh><gridHelper args={[200,100,'#718861','#608452']}/>{[0,1,2,3,4,5].map(i=><group key={i} position={[i%2===0?0:8,0,-i*14]}>{[-2.5,2.5].map(x=><mesh key={x} position={[x,2.5,0]}><boxGeometry args={[.25,5,.3]}/><meshStandardMaterial color={i%2?'#ff8952':'#eaf7ec'}/></mesh>)}<mesh position={[0,5,0]}><boxGeometry args={[5.25,.25,.3]}/><meshStandardMaterial color="#f5bb37"/></mesh></group>)}{Array.from({length:30},(_,i)=><group key={i} position={[i%2? -35:35,0,25-i*5]}><mesh position={[0,2,0]}><cylinderGeometry args={[.3,.5,4,8]}/><meshStandardMaterial color="#71533c"/></mesh><mesh position={[0,5,0]}><coneGeometry args={[2.5,6,8]}/><meshStandardMaterial color="#294e3b"/></mesh></group>)}<Flight key={run} armed={armed} keys={keys.current} report={setTelemetry}/></Canvas><div className="flight-osd">{armed?'ARMED':'DISARMED'}<br/>{telemetry}</div><div className="flight-crosshair">+</div></div><p>Click the field to focus. Space: arm/disarm · W/S: forward/back · A/D: strafe · Q/E: yaw · Shift/Ctrl: climb/descend · R: reset.</p><p>Assisted training controls with automatic hover. Gate collision and full acro physics are not implemented.</p></section>;
}
