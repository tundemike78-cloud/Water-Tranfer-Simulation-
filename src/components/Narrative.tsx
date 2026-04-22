import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Droplet, ArrowUpCircle, HelpingHand, Sprout, Wind } from 'lucide-react';

interface NarrativeProps {
  progress: number;
}

const Narrative: React.FC<NarrativeProps> = ({ progress }) => {
  const steps = [
    {
      range: [0, 15],
      title: "The Lake",
      description: "Water starts at Point A in the big blue lake. It's ready for a trip!",
      icon: <Droplet className="text-blue-400" size={32} />
    },
    {
      range: [15, 45],
      title: "The Big Push",
      description: "The big pump sucks water from the lake and pushes it into our long straw (the pipe)!",
      icon: <Wind className="text-blue-300" size={32} />
    },
    {
      range: [45, 75],
      title: "The Helper Pump",
      description: "Point B is up a big hill! The first pump needs a helper to push the water the rest of the way.",
      icon: <HelpingHand className="text-orange-400" size={32} />
    },
    {
      range: [75, 95],
      title: "Going Up Hill!",
      description: "Our pipe goes high up 100 meters. That's like a 30-story building!",
      icon: <ArrowUpCircle className="text-amber-400" size={32} />
    },
    {
      range: [95, 100],
      title: "Thirsty Plants!",
      description: "Yay! The water traveled 3.5 kilometers to reach the farm. Now the plants can drink!",
      icon: <Sprout className="text-green-400" size={32} />
    }
  ];

  const activeStep = steps.find(s => progress >= s.range[0] && progress < s.range[1]) || steps[steps.length - 1];

  return (
    <div className="flex flex-col items-center gap-4 w-full max-w-md">
      <AnimatePresence mode="wait">
        <motion.div
          key={activeStep.title}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="bg-[#12161f]/95 border-2 border-blue-500/30 p-6 rounded-2xl shadow-2xl flex flex-col items-center text-center"
        >
          <div className="mb-4 bg-blue-500/10 p-4 rounded-full border border-blue-500/20 shadow-inner">
            {activeStep.icon}
          </div>
          <h3 className="text-xl font-bold text-white mb-2 tracking-tight">{activeStep.title}</h3>
          <p className="text-slate-300 text-sm leading-relaxed">{activeStep.description}</p>
        </motion.div>
      </AnimatePresence>

      <div className="flex gap-2">
        {steps.map((_, i) => (
          <div 
            key={i} 
            className={`h-1 rounded-full transition-all duration-500 ${
              steps.indexOf(activeStep) === i ? 'w-8 bg-blue-500' : 'w-2 bg-slate-800'
            }`} 
          />
        ))}
      </div>
    </div>
  );
};

export default Narrative;
