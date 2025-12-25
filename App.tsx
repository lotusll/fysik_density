
import React, { useState } from 'react';
import Simulation from './components/Simulation';
import InfoSection from './components/InfoSection';
import ChatTutor from './components/ChatTutor';
import { Thermometer, Beaker, Info, MessageCircle, Snowflake, Droplets, Wind } from 'lucide-react';

const App: React.FC = () => {
  const [temperature, setTemperature] = useState<number>(10); // 0-150 range
  const [activeTab, setActiveTab] = useState<'learn' | 'ask'>('learn');

  const states = [
    { label: 'Is', icon: <Snowflake size={16} />, temp: 10, color: 'blue' },
    { label: 'Vatten', icon: <Droplets size={16} />, temp: 60, color: 'cyan' },
    { label: 'Ånga', icon: <Wind size={16} />, temp: 130, color: 'orange' },
  ];

  return (
    <div className="max-w-6xl mx-auto p-4 md:p-8 space-y-8">
      <header className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-blue-800">Värme, Rörelse & Densitet</h1>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
          Upptäck hur materiens små byggstenar påverkas av temperatur och hur det ändrar ett ämnes densitet.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        {/* Left Column: Simulation */}
        <section className="bg-white p-6 rounded-2xl shadow-xl border border-slate-200 lg:sticky lg:top-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold flex items-center gap-2 text-slate-800">
              <Beaker className="text-blue-500" /> Molekyl-Simulator
            </h2>
            <div className={`flex items-center gap-2 px-3 py-1 rounded-full font-mono text-lg font-bold border ${
              temperature > 100 ? 'text-orange-600 bg-orange-50 border-orange-200' : 
              temperature > 30 ? 'text-cyan-600 bg-cyan-50 border-cyan-200' : 
              'text-blue-600 bg-blue-50 border-blue-200'
            }`}>
              <Thermometer size={18} />
              <span>{Math.round(temperature)}°C</span>
            </div>
          </div>

          {/* State Selector Buttons */}
          <div className="grid grid-cols-3 gap-2 mb-6">
            {states.map((state) => (
              <button
                key={state.label}
                onClick={() => setTemperature(state.temp)}
                className={`flex flex-col items-center justify-center gap-1 py-3 px-2 rounded-xl border-2 transition-all duration-200 ${
                  (state.label === 'Is' && temperature <= 30) ||
                  (state.label === 'Vatten' && temperature > 30 && temperature <= 100) ||
                  (state.label === 'Ånga' && temperature > 100)
                    ? `border-${state.color}-500 bg-${state.color}-50 text-${state.color}-700 shadow-sm`
                    : 'border-slate-100 bg-slate-50 text-slate-400 hover:border-slate-200 hover:text-slate-600'
                }`}
              >
                {state.icon}
                <span className="text-sm font-bold uppercase tracking-wider">{state.label}</span>
              </button>
            ))}
          </div>

          <Simulation temperature={temperature} />

          <div className="mt-8 space-y-4">
            <div className="flex justify-between items-end">
              <label className="text-sm font-semibold text-slate-600">
                Finjustera temperaturen:
              </label>
            </div>
            <input
              type="range"
              min="0"
              max="150"
              value={temperature}
              onChange={(e) => setTemperature(Number(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
          </div>
        </section>

        {/* Right Column: Info & Chat */}
        <section className="space-y-6">
          <div className="flex bg-slate-200 p-1 rounded-xl">
            <button
              onClick={() => setActiveTab('learn')}
              className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg font-medium transition-all ${
                activeTab === 'learn' ? 'bg-white shadow-sm text-blue-600' : 'text-slate-600 hover:text-slate-800'
              }`}
            >
              <Info size={18} /> Lär dig mer
            </button>
            <button
              onClick={() => setActiveTab('ask')}
              className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg font-medium transition-all ${
                activeTab === 'ask' ? 'bg-white shadow-sm text-blue-600' : 'text-slate-600 hover:text-slate-800'
              }`}
            >
              <MessageCircle size={18} /> Fråga Läraren
            </button>
          </div>

          <div className="min-h-[520px]">
            {activeTab === 'learn' ? (
              <InfoSection temperature={temperature} />
            ) : (
              <ChatTutor />
            )}
          </div>
        </section>
      </div>

      <footer className="text-center text-slate-400 text-sm pt-8 border-t border-slate-200">
        &copy; 2025 Interaktivt Lärande - Materiens Tillstånd & Densitet
      </footer>
    </div>
  );
};

export default App;
