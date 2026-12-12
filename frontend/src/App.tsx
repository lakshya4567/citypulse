import { useRef, useState, type MutableRefObject } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { ArrowDownRight, ArrowUpRight, Activity, MapPin, ShieldCheck, Waves, Layers3, RotateCcw, Zap } from 'lucide-react';

type Layer = 'issues' | 'infrastructure' | 'hotspots';

const capabilities = [
  { icon: MapPin, title: 'See the whole picture', text: 'Bring scattered infrastructure reports together on one living city map.' },
  { icon: Activity, title: 'Understand what repeats', text: 'Connect nearby and recurring issues to reveal patterns that individual complaints can hide.' },
  { icon: ShieldCheck, title: 'Turn insight into action', text: 'Give civic teams a clearer way to verify, prioritise, assign and resolve problems.' },
];

const buildings = [
  [-2.9, -1.8, 0.65, 1.2, 0.65], [-1.8, -2.2, 0.8, 2.1, 0.75], [-0.5, -2.1, 0.65, 1.35, 0.65],
  [1.1, -2.2, 0.85, 1.8, 0.75], [2.5, -1.7, 0.7, 1.1, 0.7], [-2.8, -0.2, 0.8, 2.4, 0.7],
  [-1.35, -0.2, 0.65, 1.15, 0.65], [0.15, -0.15, 0.9, 2.8, 0.8], [1.75, -0.1, 0.7, 1.55, 0.7],
  [2.85, 0.2, 0.55, 1.25, 0.55], [-2.4, 1.55, 0.7, 1.35, 0.7], [-0.9, 1.8, 0.8, 2.0, 0.7],
  [0.8, 1.65, 0.7, 1.3, 0.7], [2.25, 1.7, 0.85, 2.15, 0.7],
] as const;

function Building({ data, index, active, onSelect }: { data: readonly number[]; index: number; active: boolean; onSelect: () => void }) {
  const [x, z, width, height, depth] = data;
  const color = active ? '#d9ff91' : index % 4 === 0 ? '#789b77' : index % 3 === 0 ? '#587d78' : '#52677a';
  return (
    <group position={[x, 0.24, z]} onClick={(event) => { event.stopPropagation(); onSelect(); }}>
      <mesh position={[0, height / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[width, height, depth]} />
        <meshStandardMaterial color={color} roughness={0.48} metalness={0.18} emissive={active ? '#8dbd48' : '#172d2b'} emissiveIntensity={active ? 0.5 : 0.12} />
      </mesh>
      <mesh position={[0, height + 0.012, 0]}>
        <boxGeometry args={[width + 0.08, 0.035, depth + 0.08]} />
        <meshStandardMaterial color={active ? '#e2ffad' : '#9bb4a0'} emissive={active ? '#b9f36a' : '#263b35'} emissiveIntensity={0.35} />
      </mesh>
      {height > 1.5 && <mesh position={[0, height * 0.64, depth / 2 + 0.006]}>
        <boxGeometry args={[width * 0.62, 0.09, 0.018]} />
        <meshBasicMaterial color="#c7f2b2" />
      </mesh>}
    </group>
  );
}

function Hotspot({ position, active, onClick }: { position: [number, number, number]; active: boolean; onClick: () => void }) {
  const ring = useRef<THREE.Mesh>(null);
  const dot = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (ring.current) { ring.current.scale.setScalar(0.8 + (Math.sin(t * 2.1) + 1) * 0.16); ring.current.rotation.z = t * 0.3; }
    if (dot.current) dot.current.position.y = 0.82 + Math.sin(t * 2.4) * 0.09;
  });
  return (
    <group position={position} onClick={(event) => { event.stopPropagation(); onClick(); }}>
      <mesh ref={ring} rotation-x={-Math.PI / 2} position={[0, 0.045, 0]}>
        <ringGeometry args={[0.23, 0.29, 48]} /><meshBasicMaterial color={active ? '#f4ffcf' : '#c6f36b'} transparent opacity={0.9} side={THREE.DoubleSide} />
      </mesh>
      <mesh ref={dot} position={[0, 0.82, 0]}>
        <sphereGeometry args={[0.105, 20, 20]} /><meshStandardMaterial color="#e5ffad" emissive="#b5f45c" emissiveIntensity={2.2} />
      </mesh>
      <pointLight color="#c6f36b" intensity={1.2} distance={2.2} />
    </group>
  );
}

function CityModel({ layer, selected, setSelected, pointer }: { layer: Layer; selected: number; setSelected: (n: number) => void; pointer: MutableRefObject<THREE.Vector2> }) {
  const city = useRef<THREE.Group>(null);
  const { viewport } = useThree();
  useFrame((state, delta) => {
    if (!city.current) return;
    city.current.rotation.y += (pointer.current.x * 0.14 - city.current.rotation.y) * Math.min(1, delta * 1.7);
    city.current.rotation.x += (-pointer.current.y * 0.055 - city.current.rotation.x) * Math.min(1, delta * 1.7);
    city.current.position.y = Math.sin(state.clock.elapsedTime * 0.55) * 0.055;
  });
  const visibleHotspots = layer !== 'infrastructure';
  const showBuildings = layer !== 'issues';
  return (
    <group ref={city} scale={Math.min(1, viewport.width / 8.5)}>
      <mesh position={[0, -0.05, 0]} receiveShadow>
        <cylinderGeometry args={[4.65, 4.45, 0.48, 96]} />
        <meshStandardMaterial color="#182a2a" roughness={0.72} metalness={0.2} />
      </mesh>
      <mesh position={[0, 0.205, 0]}>
        <cylinderGeometry args={[4.5, 4.5, 0.035, 96]} />
        <meshStandardMaterial color="#253c37" roughness={0.8} />
      </mesh>
      <mesh position={[0, 0.23, 0]} rotation-x={-Math.PI / 2}>
        <circleGeometry args={[4.42, 96]} />
        <meshBasicMaterial color="#a6d68b" wireframe transparent opacity={0.12} />
      </mesh>
      <mesh position={[0, 0.25, 0]} rotation-x={-Math.PI / 2}>
        <ringGeometry args={[4.2, 4.23, 96]} /><meshBasicMaterial color="#b9ed82" transparent opacity={0.8} side={THREE.DoubleSide} />
      </mesh>
      <group position={[0, 0.25, 0]}>
        <mesh rotation-x={-Math.PI / 2}><planeGeometry args={[8.7, 8.7]} /><meshBasicMaterial color="#203331" /></mesh>
        {[-1.65, 0.15, 1.9].map((z) => <mesh key={'h'+z} position={[0, 0.018, z]}><boxGeometry args={[8.1, 0.025, 0.19]} /><meshStandardMaterial color="#687c70" roughness={0.9} /></mesh>)}
        {[-2.7, -0.9, 1.05, 2.75].map((x) => <mesh key={'v'+x} position={[x, 0.02, 0]}><boxGeometry args={[0.17, 0.025, 8.1]} /><meshStandardMaterial color="#687c70" roughness={0.9} /></mesh>)}
        {[-1.65, 0.15, 1.9].map((z) => <mesh key={'line'+z} position={[0, 0.034, z]}><boxGeometry args={[7.9, 0.009, 0.018]} /><meshBasicMaterial color="#c8e3b0" transparent opacity={0.55} /></mesh>)}
      </group>
      <mesh position={[-2.1, 0.29, 2.65]}><boxGeometry args={[1.15, 0.08, 0.9]} /><meshStandardMaterial color="#3f765b" roughness={1} /></mesh>
      <mesh position={[2.85, 0.29, -2.65]}><boxGeometry args={[0.9, 0.08, 1.1]} /><meshStandardMaterial color="#3f765b" roughness={1} /></mesh>
      {showBuildings && buildings.map((building, i) => <Building key={i} data={building} index={i} active={selected === i} onSelect={() => setSelected(i)} />)}
      {visibleHotspots && <Hotspot position={[-1.35, 0.27, -0.85]} active={selected === 100} onClick={() => setSelected(100)} />}
      {visibleHotspots && <Hotspot position={[2.2, 0.27, 1.05]} active={selected === 101} onClick={() => setSelected(101)} />}
      {visibleHotspots && <Hotspot position={[0.7, 0.27, -2.75]} active={selected === 102} onClick={() => setSelected(102)} />}
      <mesh position={[0, -0.42, 0]}><cylinderGeometry args={[4.1, 4.1, 0.08, 96]} /><meshStandardMaterial color="#0e171a" metalness={0.55} roughness={0.35} /></mesh>
    </group>
  );
}

function CityScene() {
  const [layer, setLayer] = useState<Layer>('hotspots');
  const [selected, setSelected] = useState(100);
  const pointer = useRef(new THREE.Vector2(0, 0));
  const layerLabel = layer === 'hotspots' ? 'Recurring hotspot' : layer === 'issues' ? 'Reported street issue' : 'Infrastructure network';
  const selectedLabel = selected >= 100 ? (selected === 100 ? 'Waterlogging cluster' : selected === 101 ? 'Road damage cluster' : 'Streetlight outage') : 'Infrastructure site selected';
  return (
    <div className="city-experience">
      <div className="scene-topline"><span><i /> LIVE CITY MODEL</span><span>INTERACTIVE 3D / 01</span></div>
      <div className="canvas-wrap" onPointerMove={(event) => { const rect = event.currentTarget.getBoundingClientRect(); pointer.current.set(((event.clientX - rect.left) / rect.width) * 2 - 1, -(((event.clientY - rect.top) / rect.height) * 2 - 1)); }}>
        <Canvas shadows dpr={[1, 1.7]} camera={{ position: [8.6, 7.1, 9.2], fov: 36 }} gl={{ antialias: true, alpha: true }}>
          <color attach="background" args={['#0a1115']} />
          <fog attach="fog" args={['#0a1115', 15, 26]} />
          <ambientLight intensity={1.25} />
          <directionalLight position={[5, 9, 6]} intensity={2.1} castShadow shadow-mapSize={[1024, 1024]} />
          <pointLight position={[-5, 4, -4]} color="#8acb9a" intensity={24} distance={15} />
          <CityModel layer={layer} selected={selected} setSelected={setSelected} pointer={pointer} />
        </Canvas>
        <div className="scene-vignette" />
        <div className="scene-coordinates">21° 14' N&nbsp;&nbsp; 81° 38' E</div>
        <div className="scene-legend"><span><i className="legend-pulse" /> Active signal</span><span><i className="legend-building" /> Infrastructure</span></div>
      </div>
      <div className="scene-controls glass-surface">
        <div className="layer-heading"><Layers3 size={14} /><span>VISUALISE LAYER</span></div>
        <div className="layer-buttons">
          <button className={layer === 'hotspots' ? 'active' : ''} onClick={() => setLayer('hotspots')}>Hotspots</button>
          <button className={layer === 'issues' ? 'active' : ''} onClick={() => setLayer('issues')}>Issues</button>
          <button className={layer === 'infrastructure' ? 'active' : ''} onClick={() => setLayer('infrastructure')}>Infrastructure</button>
        </div>
      </div>
      <div className="scene-insight glass-surface"><div className="insight-symbol"><Zap size={15} /></div><div><small>{layerLabel.toUpperCase()}</small><b>{selectedLabel}</b><span>Tap a building or signal to explore</span></div><span className="insight-live">LIVE</span></div>
      <div className="scene-footnote"><RotateCcw size={11} /> MOVE POINTER TO ROTATE THE CITY</div>
    </div>
  );
}

function App() {
  return (
    <main className="site-shell">
      <div className="ambient ambient-one" /><div className="ambient ambient-two" />
      <header className="topbar glass-surface">
        <a className="brand" href="#top" aria-label="CityPulse home"><span className="brand-mark"><Waves size={19} strokeWidth={2.2} /></span><span>citypulse<span className="brand-period">.</span></span></a>
        <nav className="desktop-nav" aria-label="Main navigation"><a href="#why">Why CityPulse</a><a href="#how">How it works</a><a href="#platform">Platform</a></nav>
        <a className="nav-cta" href="#platform">Explore the platform <ArrowUpRight size={15} /></a>
      </header>
      <section className="hero" id="top">
        <div className="hero-copy">
          <div className="eyebrow glass-surface"><span className="status-dot" /> A clearer picture of every city</div>
          <h1>See the signals.<br /><span>Shape the city.</span></h1>
          <p className="hero-description">A city is more than the problems reported in it. CityPulse connects those signals to reveal what is happening, where it keeps happening, and what needs attention next.</p>
          <div className="hero-actions"><a className="primary-button" href="#platform">Discover CityPulse <ArrowUpRight size={17} /></a><a className="text-link" href="#how">Explore how it works <ArrowDownRight size={16} /></a></div>
          <div className="hero-note"><span className="note-line" /> From individual reports to city-wide understanding</div>
        </div>
        <CityScene />
        <div className="hero-bottom"><span>01 / A NEW WAY TO SEE YOUR CITY</span><span>SCROLL TO EXPLORE <ArrowDownRight size={14} /></span></div>
      </section>
      <section className="intro-section" id="why"><div className="section-label">THE CITYPULSE APPROACH</div><div className="intro-grid"><h2>Don't just collect<br />complaints. <span>Connect them.</span></h2><p>One damaged road is a report. Ten reports around the same junction may reveal a pattern. CityPulse helps turn individual observations into a shared understanding of city infrastructure.</p></div></section>
      <section className="capabilities" id="how">{capabilities.map(({ icon: Icon, title, text }, index) => <article className="capability-card glass-surface" key={title}><div className="capability-top"><span>0{index + 1}</span><Icon size={21} /></div><h3>{title}</h3><p>{text}</p></article>)}</section>
      <section className="platform-section" id="platform"><div><div className="section-label">BUILT FOR SHARED PROGRESS</div><h2>A better view.<br /><span>A more responsive city.</span></h2></div><p>CityPulse brings citizens, civic intelligence and municipal teams into one connected workflow — from the first report to visible resolution.</p><a className="primary-button" href="mailto:hello@citypulse.example">Bring CityPulse to your city <ArrowUpRight size={17} /></a></section>
      <footer className="footer"><a className="brand" href="#top"><span className="brand-mark"><Waves size={17} /></span><span>citypulse<span className="brand-period">.</span></span></a><span>A city that understands its problems.</span><span>© {new Date().getFullYear()} CityPulse</span></footer>
    </main>
  );
}

export default App;
