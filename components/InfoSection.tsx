
import React from 'react';
import { MatterState } from '../types';

interface InfoSectionProps {
  temperature: number;
}

const InfoSection: React.FC<InfoSectionProps> = ({ temperature }) => {
  const state = temperature < 30 ? MatterState.SOLID : temperature < 100 ? MatterState.LIQUID : MatterState.GAS;

  const content = {
    [MatterState.SOLID]: {
      title: "Is: Fast Form",
      desc: "I is sitter molekylerna på bestämda platser i ett mönster. De rör sig inte fritt utan vibrerar bara litegrann. Eftersom de sitter tätt ihop är densiteten hög.",
      key: "Vibrationer vid låg temperatur."
    },
    [MatterState.LIQUID]: {
      title: "Vatten: Flytande Form",
      desc: "När temperaturen stiger rör sig molekylerna mer och mer. Till slut bryts mönstret och de kan glida runt varandra. De tar mer plats, vilket betyder att densiteten minskar något.",
      key: "Friare rörelse och utvidgning."
    },
    [MatterState.GAS]: {
      title: "Vattenånga: Gasform",
      desc: "I vattenånga rör sig molekylerna helt fritt och med mycket hög fart. De krockar med varandra och behållarens väggar. De sprider ut sig enormt mycket, vilket ger en mycket låg densitet.",
      key: "Kaotisk rörelse och maximal volym."
    }
  };

  const current = content[state];

  return (
    <div className="bg-white p-6 rounded-2xl shadow-lg border border-slate-100 animate-in fade-in duration-500">
      <h3 className="text-2xl font-bold text-slate-800 mb-4">{current.title}</h3>
      <p className="text-slate-600 leading-relaxed mb-6">
        {current.desc}
      </p>
      
      <div className="space-y-4">
        <div className="flex items-start gap-4 p-4 bg-blue-50 rounded-xl border border-blue-100">
          <div className="bg-blue-500 text-white p-2 rounded-lg font-bold">!</div>
          <div>
            <h4 className="font-semibold text-blue-900">Visste du?</h4>
            <p className="text-sm text-blue-700">
              Vatten är ett av få ämnen som faktiskt har lägre densitet som fast ämne (is) än som vätska precis vid fryspunkten! Det är därför is flyter.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="p-4 border border-slate-100 rounded-xl">
            <h5 className="text-xs font-bold text-slate-400 uppercase">Huvudprincip</h5>
            <p className="text-sm font-medium text-slate-700">{current.key}</p>
          </div>
          <div className="p-4 border border-slate-100 rounded-xl">
            <h5 className="text-xs font-bold text-slate-400 uppercase">Densitet</h5>
            <p className="text-sm font-medium text-slate-700">
              {state === MatterState.GAS ? 'Minskar dramatiskt' : 'Minskar gradvis'} vid uppvärmning.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InfoSection;
