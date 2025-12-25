
import React, { useState, useEffect, useRef } from 'react';
import { Molecule, MatterState } from '../types';

interface SimulationProps {
  temperature: number;
}

const Simulation: React.FC<SimulationProps> = ({ temperature }) => {
  const [molecules, setMolecules] = useState<Molecule[]>([]);
  const requestRef = useRef<number>();
  const containerSize = 400;
  const moleculeCount = 45;
  const radius = 7;

  // Initialize molecules in a loose grid
  useEffect(() => {
    const initialMolecules: Molecule[] = [];
    const cols = 9;
    for (let i = 0; i < moleculeCount; i++) {
      const col = i % cols;
      const row = Math.floor(i / cols);
      const baseX = 50 + col * 35;
      const baseY = 240 + row * 32;
      initialMolecules.push({
        id: i,
        x: baseX,
        y: baseY,
        vx: (Math.random() - 0.5) * 2,
        vy: (Math.random() - 0.5) * 2,
        baseX: baseX,
        baseY: baseY,
      });
    }
    setMolecules(initialMolecules);
  }, []);

  const animate = (time: number) => {
    setMolecules((prev) => {
      const state = temperature <= 30 ? MatterState.SOLID : temperature <= 100 ? MatterState.LIQUID : MatterState.GAS;
      
      return prev.map((m) => {
        let { x, y, vx, vy, baseX, baseY } = m;
        // Speed scaling: Gas is much faster, Solid is just vibration
        const speedMultiplier = state === MatterState.GAS 
          ? (temperature - 100) * 0.2 + 2 
          : state === MatterState.LIQUID 
            ? (temperature / 50) + 0.5 
            : 0.5;

        if (state === MatterState.SOLID) {
          // Vibrate around base position (Lattice structure)
          const jitter = (temperature / 15) + 0.5;
          x = baseX + Math.sin(time / 100 + m.id) * jitter;
          y = baseY + Math.cos(time / 100 + m.id) * jitter;
        } else if (state === MatterState.LIQUID) {
          // Liquid movement: mostly bottom-constrained but fluid
          x += vx * speedMultiplier;
          y += vy * speedMultiplier;

          // Gravity pull to simulate liquid at bottom
          vy += 0.05;

          // Boundaries for liquid (bottom 60% of container)
          const liquidCeiling = 180;
          if (x < radius || x > containerSize - radius) vx *= -1;
          if (y < liquidCeiling || y > containerSize - radius) vy *= -1;
          
          // Friction/Damping for liquid behavior
          vx *= 0.99;
          vy *= 0.99;
          
          // Interaction: simple wall bouncing
          x = Math.max(radius, Math.min(containerSize - radius, x));
          y = Math.max(liquidCeiling, Math.min(containerSize - radius, y));
        } else {
          // Gas state: move freely across entire frame
          x += vx * speedMultiplier;
          y += vy * speedMultiplier;

          if (x < radius || x > containerSize - radius) vx *= -1;
          if (y < radius || y > containerSize - radius) vy *= -1;

          x = Math.max(radius, Math.min(containerSize - radius, x));
          y = Math.max(radius, Math.min(containerSize - radius, y));
        }

        return { ...m, x, y, vx, vy };
      });
    });
    requestRef.current = requestAnimationFrame(animate);
  };

  useEffect(() => {
    requestRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(requestRef.current!);
  }, [temperature]);

  const getStateInfo = () => {
    if (temperature <= 30) return { label: 'FAST FORM (IS)', color: '#3b82f6', bg: 'bg-blue-100' };
    if (temperature <= 100) return { label: 'FLYTANDE FORM (VATTEN)', color: '#0ea5e9', bg: 'bg-cyan-100' };
    return { label: 'GASFORM (VATTENÅNGA)', color: '#f97316', bg: 'bg-orange-100' };
  };

  const stateInfo = getStateInfo();

  return (
    <div className="space-y-4">
      {/* Simulation Frame */}
      <div className="relative aspect-square w-full max-w-[400px] mx-auto overflow-hidden rounded-2xl border-4 border-slate-200 shadow-inner bg-slate-50">
        <svg
          width="100%"
          height="100%"
          viewBox={`0 0 ${containerSize} ${containerSize}`}
          preserveAspectRatio="xMidYMid meet"
        >
          {/* Background grid */}
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#e2e8f0" strokeWidth="1" />
            </pattern>
            <radialGradient id="moleculeGrad" cx="30%" cy="30%" r="50%">
              <stop offset="0%" stopColor="white" stopOpacity="0.4" />
              <stop offset="100%" stopColor="white" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />

          {/* Molecules */}
          {molecules.map((m) => (
            <g key={m.id}>
              <circle
                cx={m.x}
                cy={m.y}
                r={radius}
                fill={stateInfo.color}
                className="transition-colors duration-500"
              />
              <circle
                cx={m.x}
                cy={m.y}
                r={radius}
                fill="url(#moleculeGrad)"
              />
            </g>
          ))}

          {/* Heat source visual at bottom */}
          <rect
            x="0"
            y={containerSize - 4}
            width={containerSize}
            height="4"
            fill={temperature > 100 ? '#f97316' : temperature > 30 ? '#ef4444' : '#94a3b8'}
            className="transition-colors duration-500"
          />
        </svg>

        {/* Floating Label */}
        <div className="absolute top-4 left-4 right-4 flex justify-center pointer-events-none">
          <div className={`px-4 py-1 rounded-full text-[10px] font-black tracking-widest text-white shadow-lg bg-opacity-90 transition-colors duration-500`} style={{ backgroundColor: stateInfo.color }}>
            {stateInfo.label}
          </div>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-3 gap-2 text-center bg-slate-50 p-3 rounded-xl border border-slate-100">
        <div>
          <p className="text-[9px] uppercase font-bold text-slate-400 mb-1 tracking-tighter">Rörelse</p>
          <p className="text-sm font-bold text-slate-700">
            {temperature > 100 ? 'Hög fart' : temperature > 30 ? 'Flyter fritt' : 'Vibrerar'}
          </p>
        </div>
        <div className="border-x border-slate-200">
          <p className="text-[9px] uppercase font-bold text-slate-400 mb-1 tracking-tighter">Densitet</p>
          <p className="text-sm font-bold text-slate-700">
            {temperature > 100 ? 'Mycket låg' : temperature > 30 ? 'Medium' : 'Hög'}
          </p>
        </div>
        <div>
          <p className="text-[9px] uppercase font-bold text-slate-400 mb-1 tracking-tighter">Byggstenar</p>
          <p className="text-sm font-bold text-slate-700">
            {temperature > 100 ? 'Spridda' : temperature > 30 ? 'Tillsammans' : 'Fastlåsta'}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Simulation;
