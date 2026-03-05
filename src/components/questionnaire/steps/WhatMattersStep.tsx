'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowLeft, ArrowRight, Award, DollarSign, Shield, Palette } from 'lucide-react';
import type { WhatMattersMost } from '@/types';

interface WhatMattersStepProps {
  value?: WhatMattersMost[];
  onUpdate: (value: WhatMattersMost[]) => void;
  onNext: () => void;
  onPrev: () => void;
}

export function WhatMattersStep({ value = [], onUpdate, onNext, onPrev }: WhatMattersStepProps) {
  const options: { value: WhatMattersMost; label: string; icon: React.ReactNode; description: string }[] = [
    {
      value: 'brand',
      label: 'Brand Reputation',
      icon: <Award className="w-6 h-6" />,
      description: 'Known brands like AGL, Paradigm',
    },
    {
      value: 'price',
      label: 'Budget-Friendly',
      icon: <DollarSign className="w-6 h-6" />,
      description: 'Best value for money',
    },
    {
      value: 'quality',
      label: 'Premium Quality',
      icon: <Shield className="w-6 h-6" />,
      description: 'Durability & performance',
    },
    {
      value: 'design',
      label: 'Design Aesthetics',
      icon: <Palette className="w-6 h-6" />,
      description: 'Looks & visual appeal',
    },
  ];

  const toggleOption = (option: WhatMattersMost) => {
    if (value.includes(option)) {
      onUpdate(value.filter((v) => v !== option));
    } else {
      onUpdate([...value, option]);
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
          What matters most to you?
        </h2>
        <p className="text-gray-600">
          Select all that apply - this helps us tailor recommendations
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-2xl mb-6">
        {options.map((option) => (
          <Card
            key={option.value}
            className={`cursor-pointer transition-all duration-300 hover:shadow-lg ${
              value.includes(option.value)
                ? 'ring-2 ring-amber-500 bg-amber-50 shadow-lg'
                : 'hover:bg-gray-50'
            }`}
            onClick={() => toggleOption(option.value)}
          >
            <CardContent className="p-4 flex items-center gap-4">
              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center transition-colors ${
                  value.includes(option.value)
                    ? 'bg-amber-500 text-white'
                    : 'bg-gray-100 text-gray-600'
                }`}
              >
                {option.icon}
              </div>
              <div>
                <h3 className="font-semibold">{option.label}</h3>
                <p className="text-sm text-gray-500">{option.description}</p>
              </div>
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
          disabled={value.length === 0}
          className="bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white flex items-center gap-2"
        >
          Continue
          <ArrowRight className="w-4 h-4" />
        </Button>
      </div>
    </motion.div>
  );
}
