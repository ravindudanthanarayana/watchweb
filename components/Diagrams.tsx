
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Activity, Clock, BarChart2, Zap, Settings, Sun, Moon } from 'lucide-react';

// --- WATCH COMPLICATION INTERACTIVE ---
export const WatchComplicationDiagram: React.FC = () => {
  // Simulating active zones on a watch face
  const [activeZone, setActiveZone] = useState<number | null>(null);

  const zones = [
    { id: 12, label: 'Moonphase', icon: <Moon size={16}/>, x: '50%', y: '25%' },
    { id: 3, label: 'Date Window', icon: <Clock size={16}/>, x: '75%', y: '50%' },
    { id: 6, label: 'Chronograph', icon: <Activity size={16}/>, x: '50%', y: '75%' },
    { id: 9, label: 'Small Seconds', icon: <Zap size={16}/>, x: '25%', y: '50%' },
  ];

  return (
    <div className="flex flex-col items-center p-8 bg-white rounded-xl shadow-sm border border-stone-200 my-8">
      <h3 className="font-serif text-xl mb-4 text-stone-800">Interactive: The Meridian Dial</h3>
      <p className="text-sm text-stone-500 mb-6 text-center max-w-md">
        Click the complications on the dial to inspect their function and specifications.
      </p>
      
      <div className="relative w-72 h-72 bg-[#F5F4F0] rounded-full border-[6px] border-stone-300 shadow-xl flex items-center justify-center relative overflow-hidden">
         {/* Dial Texture */}
         <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(255,255,255,0.8)_0%,rgba(240,240,240,1)_100%)]"></div>
         
         {/* Minute Marks */}
         {[...Array(60)].map((_, i) => (
             <div key={i} className="absolute w-full h-full" style={{ transform: `rotate(${i * 6}deg)` }}>
                 <div className={`mx-auto bg-stone-800 ${i % 5 === 0 ? 'w-1 h-3' : 'w-0.5 h-1.5'}`}></div>
             </div>
         ))}

         {/* Hands (Static for decorative purpose) */}
         <div className="absolute w-1 h-24 bg-stone-900 rounded-full origin-bottom bottom-1/2 left-[calc(50%-2px)] transform rotate-45 shadow-sm"></div>
         <div className="absolute w-1.5 h-16 bg-stone-900 rounded-full origin-bottom bottom-1/2 left-[calc(50%-3px)] transform -rotate-15 shadow-sm"></div>
         <div className="absolute w-0.5 h-28 bg-nobel-gold origin-bottom bottom-1/2 left-[calc(50%-1px)] transform rotate-[180deg]"></div>
         <div className="absolute w-3 h-3 bg-nobel-gold rounded-full z-10 border-2 border-white"></div>

         {/* Interactive Complications */}
         {zones.map(zone => (
             <button
                key={zone.id}
                onClick={() => setActiveZone(activeZone === zone.id ? null : zone.id)}
                className={`absolute w-12 h-12 -ml-6 -mt-6 rounded-full flex items-center justify-center transition-all duration-300 z-20 ${activeZone === zone.id ? 'bg-stone-900 text-nobel-gold scale-110 shadow-lg ring-4 ring-stone-200' : 'bg-white/80 border border-stone-300 hover:bg-white hover:scale-105 text-stone-600'}`}
                style={{ left: zone.x, top: zone.y }}
             >
                {zone.icon}
             </button>
         ))}
      </div>

      <div className="mt-8 h-20 w-full text-center">
          <AnimatePresence mode="wait">
            {activeZone ? (
                <motion.div 
                    key={activeZone}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="p-3 bg-stone-50 border border-stone-200 rounded-lg inline-block"
                >
                    <div className="text-xs font-bold tracking-widest uppercase text-nobel-gold mb-1">
                        {zones.find(z => z.id === activeZone)?.label}
                    </div>
                    <div className="text-sm text-stone-600 font-serif italic">
                        {activeZone === 12 && "Precision moonphase display, requiring correction only once every 122 years."}
                        {activeZone === 3 && "Instantaneous date change at midnight. Quick-set mechanism."}
                        {activeZone === 6 && "12-hour chronograph counter with flyback function."}
                        {activeZone === 9 && "Continuous seconds sub-dial with hacking seconds for precise synchronization."}
                    </div>
                </motion.div>
            ) : (
                 <div className="text-sm text-stone-400 italic flex items-center justify-center h-full">
                    Select a complication to view details
                 </div>
            )}
          </AnimatePresence>
      </div>
    </div>
  );
};

// --- CALIBER FLOW DIAGRAM ---
export const CaliberFlowDiagram: React.FC = () => {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
        setStep(s => (s + 1) % 4);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center p-8 bg-[#F5F4F0] rounded-xl border border-stone-200 my-8">
      <h3 className="font-serif text-xl mb-4 text-stone-900">Energy Transmission</h3>
      <p className="text-sm text-stone-600 mb-6 text-center max-w-md">
        Visualizing the flow of kinetic energy through the Caliber 9000 movement.
      </p>

      <div className="relative w-full max-w-lg h-56 bg-white rounded-lg shadow-inner overflow-hidden mb-6 border border-stone-200 flex items-center justify-center gap-4 md:gap-8 p-4">
        
        {/* Stage 1: Mainspring */}
        <div className="flex flex-col items-center gap-2">
            <div className={`w-16 h-16 rounded-full border-2 flex flex-col items-center justify-center transition-colors duration-500 ${step === 0 ? 'border-nobel-gold bg-nobel-gold/10' : 'border-stone-200 bg-stone-50'}`}>
                <div className={`w-10 h-10 border-4 border-stone-400 rounded-full border-t-transparent ${step === 0 ? 'animate-spin' : ''}`} style={{ animationDuration: '3s' }}></div>
            </div>
            <span className="text-[10px] uppercase font-bold tracking-wider text-stone-500">Barrel</span>
        </div>

        {/* Arrow */}
        <motion.div animate={{ opacity: step >= 1 ? 1 : 0.3, x: step >= 1 ? 0 : -5 }}>→</motion.div>

        {/* Stage 2: Gear Train */}
        <div className="flex flex-col items-center gap-2">
             <div className={`w-16 h-16 rounded-full border-2 flex flex-col items-center justify-center transition-colors duration-500 relative overflow-hidden ${step === 1 ? 'border-stone-800 bg-stone-800 text-white' : 'border-stone-200 bg-stone-50'}`}>
                <Settings size={24} className={step === 1 ? 'text-nobel-gold animate-spin' : 'text-stone-300'} style={{ animationDuration: '4s' }} />
             </div>
             <span className="text-[10px] uppercase font-bold tracking-wider text-stone-500">Train</span>
        </div>

        {/* Arrow */}
        <motion.div animate={{ opacity: step >= 2 ? 1 : 0.3, x: step >= 2 ? 0 : -5 }}>→</motion.div>

        {/* Stage 3: Escapement */}
        <div className="flex flex-col items-center gap-2">
            <div className={`w-16 h-16 rounded-full border-2 flex flex-col items-center justify-center transition-colors duration-500 ${step === 2 || step === 3 ? 'border-stone-800 bg-stone-900' : 'border-stone-200 bg-stone-50'}`}>
                 <Activity size={24} className={step >= 2 ? 'text-nobel-gold animate-pulse' : 'text-stone-300'} />
            </div>
            <span className="text-[10px] uppercase font-bold tracking-wider text-stone-500">Balance</span>
        </div>

      </div>

      <div className="flex gap-2">
          {['Wind', 'Transmit', 'Regulate', 'Oscillate'].map((s, i) => (
              <div key={i} className={`h-1 rounded-full transition-all duration-300 ${step === i ? 'w-8 bg-nobel-gold' : 'w-2 bg-stone-300'}`}></div>
          ))}
      </div>
      <div className="mt-2 text-xs font-serif italic text-stone-500">
          {step === 0 && "Mainspring stores kinetic energy."}
          {step === 1 && "Gear train transmits torque."}
          {step === 2 && "Escapement distributes impulses."}
          {step === 3 && "Balance wheel oscillates at 28,800 vph."}
      </div>
    </div>
  );
};

// --- ACCURACY CHART ---
export const AccuracyChart: React.FC = () => {
    const [model, setModel] = useState<'Standard' | 'Chronometer' | 'Master'>('Master');
    
    // Deviation in seconds per day
    const data = {
        'Standard': { dev: 12, reserve: 38 },
        'Chronometer': { dev: 4, reserve: 48 },
        'Master': { dev: 2, reserve: 72 } 
    };

    const current = data[model];
    const maxDev = 15;
    const maxRes = 80;

    return (
        <div className="flex flex-col md:flex-row gap-8 items-center p-8 bg-stone-900 text-stone-100 rounded-xl my-8 border border-stone-800 shadow-lg">
            <div className="flex-1 min-w-[240px]">
                <h3 className="font-serif text-xl mb-2 text-nobel-gold">Performance Metrics</h3>
                <p className="text-stone-400 text-sm mb-4 leading-relaxed">
                    Comparison of the CHRONOS Caliber 9000 against standard mechanical movements and COSC certification requirements.
                </p>
                <div className="flex gap-2 mt-6">
                    {['Standard', 'Chronometer', 'Master'].map((m) => (
                        <button 
                            key={m}
                            onClick={() => setModel(m as any)} 
                            className={`px-3 py-1.5 rounded text-sm font-medium transition-all duration-200 border ${model === m ? 'bg-nobel-gold text-stone-900 border-nobel-gold' : 'bg-transparent text-stone-400 border-stone-700 hover:border-stone-500 hover:text-stone-200'}`}
                        >
                            {m}
                        </button>
                    ))}
                </div>
            </div>
            
            <div className="w-full md:w-80 space-y-6">
                
                {/* Accuracy Bar */}
                <div>
                    <div className="flex justify-between text-xs font-bold tracking-widest text-stone-500 mb-2">
                        <span>ACCURACY (+/- SEC/DAY)</span>
                        <span className="text-white">{current.dev}s</span>
                    </div>
                    <div className="h-4 bg-stone-800 rounded-full overflow-hidden relative">
                         {/* Invert visual because lower is better */}
                         <motion.div 
                            className="h-full bg-nobel-gold absolute left-0"
                            initial={{ width: 0 }}
                            animate={{ width: `${(1 - (current.dev / maxDev)) * 100}%` }}
                            transition={{ type: "spring", stiffness: 50 }}
                         />
                    </div>
                    <div className="text-[10px] text-stone-600 mt-1 text-right">Lower is better</div>
                </div>

                {/* Power Reserve Bar */}
                <div>
                    <div className="flex justify-between text-xs font-bold tracking-widest text-stone-500 mb-2">
                        <span>POWER RESERVE (HOURS)</span>
                        <span className="text-white">{current.reserve}h</span>
                    </div>
                     <div className="h-4 bg-stone-800 rounded-full overflow-hidden relative">
                         <motion.div 
                            className="h-full bg-stone-500 absolute left-0"
                            initial={{ width: 0 }}
                            animate={{ width: `${(current.reserve / maxRes) * 100}%` }}
                            transition={{ type: "spring", stiffness: 50, delay: 0.1 }}
                         />
                    </div>
                </div>

            </div>
        </div>
    )
}

import { AnimatePresence } from 'framer-motion';
