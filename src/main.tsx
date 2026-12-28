import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';
import { useBuildStore } from './state/buildStore';
import { flowSteps, type PartCategory } from './domain/schema';
import { parts } from './data/parts';
import { calculateMetrics, evaluateCompatibility } from './domain/compatibility';
import { FlightLab } from './components/FlightLab';
import { Workbench } from './components/Workbench';
import { WiringLab } from './components/WiringLab';
import { Simulator } from './components/Simulator';
import './pages.css';
import { DroneGuide } from './components/DroneGuide';

const icons = ['⌂', '◈', '⌁', '◉', '⌘', '✦'];
const categories: PartCategory[] = ['frame', 'motors', 'esc', 'fc', 'battery'];

function App() {
  const b = useBuildStore(); const [activeStep, setActiveStep] = useState(0);
  useEffect(() => {
    const button = document.querySelector<HTMLButtonElement>('.continue');
    const parts = document.querySelector<HTMLElement>('.power-label');
    const goToParts = () => parts?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    button?.addEventListener('click', goToParts);
    return () => button?.removeEventListener('click', goToParts);
  }, []);
  const selected = Object.fromEntries(Object.entries(b.selectedParts).map(([c, id]) => [c, parts.find(p => p.id === id)]));
  const metrics = calculateMetrics(selected);
  const warnings = evaluateCompatibility(b, selected);
  return <div className={'app ' + (b.theme === 'light' ? 'light' : '')}>
    <aside className="rail"><div className="brand"><span className="brand-mark">✦</span><span>FPV<br/><b>FORGE</b></span></div><nav>{flowSteps.map((s, i) => <button className={i === activeStep ? 'active' : ''} onClick={() => { setActiveStep(i); window.scrollTo(0,0); }} key={s}><span>{icons[i]}</span>{s}</button>)}</nav><div className="rail-bottom"><button>⚙</button><button>?</button></div></aside>
    <main><header><div><p className="eyebrow">BUILD GUIDE <span>•</span> 01 / 06</p><h1>{['Choose your components','Assembly workbench','Wiring bench','Power testing','Radio calibration','Flight simulator'][activeStep]}</h1><p className="subhead">Build a 5-inch quad with decisions you can understand and verify.</p></div><div className="header-actions"><button className="icon-btn" onClick={b.toggleTheme}>{b.theme === 'dark' ? '☼' : '☾'}</button><button className="mode" onClick={b.toggleMode}><span className="dot"/>{b.beginnerMode ? 'Beginner' : 'Expert'} mode</button><div className="avatar">AD</div></div></header>
      <section className="progress"><div className="progress-line"><div className="progress-fill" style={{width:`${((activeStep + 1) / 6) * 100}%`}}/></div><span>{activeStep + 1} of 6</span><button className="save">↗ Export build</button></section>
      <div hidden={activeStep!==0}><section className="forge-deck"><div className="deck-hud"><span className="live-dot">● LIVE BUILD</span><span>SYS / FORGE-01</span></div><div className="deck-copy"><p className="eyebrow">WORKBENCH VIEWPORT</p><h2>{b.style.replace('-', ' ').toUpperCase()} <em>CONFIGURATION</em></h2><p>Assemble your machine in the virtual bay.</p></div><div className="deck-drone"><div className="arm a1"/><div className="arm a2"/><div className="arm a3"/><div className="arm a4"/><div className="deck-body"/><div className="deck-camera"/></div><div className="deck-readout left">MASS <b>{metrics.weightG || '---'} G</b><br/>POWER <b>{b.cells}S</b></div><div className="deck-readout right">VIDEO <b>{b.video.toUpperCase()}</b><br/>STATUS <b className="lime">READY</b></div><div className="deck-grid"/></section>
      <section className="workspace"><div className="left-column"><div className="section-label">01 <span>Mission profile</span></div><div className="style-grid">{(['freestyle', 'racing', 'cinematic', 'long-range'] as const).map(s => <button onClick={() => b.setStyle(s)} className={'style-card ' + (b.style === s ? 'selected' : '')} key={s}><span className="style-icon">{s === 'freestyle' ? '◒' : s === 'racing' ? '⌁' : s === 'cinematic' ? '▣' : '↗'}</span><span>{s.replace('-', ' ')}</span><small>{s === 'freestyle' ? 'Durable & expressive' : s === 'racing' ? 'Fast & precise' : s === 'cinematic' ? 'Smooth & stable' : 'Efficient & far'}</small></button>)}</div>
        <div className="section-label power-label">02 <span>Parts configurator</span></div><div className="part-list">{categories.map(c => <div className="part-row" key={c}><div><label>{c}</label><small>{selected[c]?.verified ? 'Verified source' : 'Needs verification'}</small></div><select value={b.selectedParts[c] || ''} onChange={e => e.target.value && b.setPart(c, e.target.value)}><option value="">Select {c}</option>{parts.filter(p => p.category === c).map(p => <option value={p.id} key={p.id}>{p.name}</option>)}</select></div>)}</div></div>
        <aside className="summary"><div className="summary-top"><div><p className="eyebrow">LIVE BUILD SUMMARY</p><h2>Untitled 5-inch</h2></div><span className="status">DRAFT</span></div><div className="metric-grid"><div><strong>{metrics.weightG || '—'}</strong><span>WEIGHT / G</span></div><div><strong>{metrics.thrustToWeight ? metrics.thrustToWeight.toFixed(1) + '×' : '—'}</strong><span>THRUST / WEIGHT</span></div><div><strong>{metrics.cost ? '$' + metrics.cost : '—'}</strong><span>PARTS COST</span></div><div><strong>{metrics.unverified || '0'}</strong><span>UNVERIFIED</span></div></div><div className="summary-row"><span>Profile</span><strong>{b.style.replace('-', ' ')}</strong></div><div className="summary-row"><span>Power</span><strong>{b.cells}S LiPo</strong></div><div className="summary-row"><span>Video</span><strong>{b.video.toUpperCase()}</strong></div><div className="warnings"><p className="eyebrow">COMPATIBILITY CHECK</p>{warnings.map((w, i) => <div className={'warning ' + w.level} key={i}><b>{w.level === 'error' ? '!' : w.level === 'warning' ? '△' : 'i'} {w.title}</b><span>{w.detail}</span></div>)}</div><button className="continue">Continue to parts <span>→</span></button><p className="privacy">Saved locally in this browser</p></aside></section>
      <DroneGuide /></div><div hidden={activeStep!==1}><Workbench /></div><div hidden={activeStep!==2 && activeStep!==3}><WiringLab /></div>{activeStep===4 && <FlightLab />}{activeStep===5 && <Simulator />}<footer><span><b>⌕</b> Press <kbd>⌘ K</kbd> to search anything</span><span>FPV Forge <em>v0.5 / Module 5</em></span></footer></main></div>;
}
createRoot(document.getElementById('root')!).render(<React.StrictMode><App /></React.StrictMode>);
