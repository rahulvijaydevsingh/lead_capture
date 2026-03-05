'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowLeft, ArrowRight, Droplets, Flame, Shield, Sparkles, Sun, HelpCircle } from 'lucide-react';

interface ConcernsStepProps {
  value?: string[];
  onUpdate: (value: string[]) => void;
  onNext: () => void;
  onPrev: () => void;
}

const CONCERNS = [
  { value: 'stain_resistance', label: 'Stain Resistance', icon: <Droplets className="w-5 h-5" /> },
  { value: 'heat_resistance', label: 'Heat Resistance', icon: <Flame className="w-5 h-5" /> },
  { value: 'durability', label: 'Durability', icon: <Shield className="w-5 h-5" /> },
  { value: 'scratch_resistance', label: 'Scratch Resistance', icon: <Sparkles className="w-5 h-5" /> },
  { value: 'outdoor_suitability', label: 'Outdoor Use', icon: <Sun className="w-5 h-5" /> },
  { value: 'natural_vs_manmade', label: 'Natural vs Man-made', icon: <HelpCircle className="w-5 h-5" /> },
];

export function ConcernsStep({ value = [], onUpdate, onNext, onPrev }: ConcernsStepProps) {
  const toggleConcern = (concern: string) => {
    if (value.includes(concern)) {
      onUpdate(value.filter((v) => v !== concern));
    } else {
      onUpdate([...value, concern]);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="flex flex-col items-center justify-center min-h-[60vh] px-4"
    >
      <div className="text-center mb-8">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
          Any specific concerns?
        </h2>
        <p className="text-gray-600">
          We&apos;ll address these in your personalized recommendations
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 w-full max-w-2xl mb-6">
        {CONCERNS.map((concern) => (
          <Card
            key={concern.value}
            className={`cursor-pointer transition-all duration-300 hover:shadow-lg ${
              value.includes(concern.value)
                ? 'ring-2 ring-amber-500 bg-amber-50 shadow-lg'
                : 'hover:bg-gray-50'
            }`}
            onClick={() => toggleConcern(concern.value)}
          >
            <CardContent className="p-4 flex items-center gap-3">
              <div
                className={`w-10 h-10 rounded-lg flex items-center justify-center transition-colors ${
                  value.includes(concern.value)
                    ? 'bg-amber-500 text-white'
                    : 'bg-gray-100 text-gray-600'
                }`}
              >
                {concern.icon}
              </div>
              <span className="font-medium text-sm">{concern.label}</span>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="flex gap-4">
        <Button variant="outline" onClick={onPrev} className="flex items-center gap-2">
          <ArrowLeft className="w-4 h-4" />
          Back
        </Button>
        <Button
          onClick={onNext}
          className="bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white flex items-center gap-2"
        >
          Continue
          <ArrowRight className="w-4 h-4" />
        </Button>
      </div>
    </motion.div>
  );
}
