'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Contrast, Palette, Sparkles, ArrowLeft, ArrowRight } from 'lucide-react';
import type { DesignTone } from '@/types';

interface DesignToneStepProps {
  value?: DesignTone;
  onUpdate: (value: DesignTone) => void;
  onNext: () => void;
  onPrev: () => void;
}

export function DesignToneStep({ value, onUpdate, onNext, onPrev }: DesignToneStepProps) {
  const options: { value: DesignTone; label: string; icon: React.ReactNode; description: string }[] = [
    {
      value: 'contrast',
      label: 'Contrast',
      icon: <Contrast className="w-8 h-8" />,
      description: 'White shutters with gray or black countertop',
    },
    {
      value: 'same_tone',
      label: 'Same Tone',
      icon: <Palette className="w-8 h-8" />,
      description: 'Similar shades for a seamless look',
    },
    {
      value: 'open_to_suggestions',
      label: 'Open to Ideas',
      icon: <Sparkles className="w-8 h-8" />,
      description: 'Let our experts suggest the best',
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="flex flex-col items-center justify-center min-h-[60vh] px-4"
    >
      <div className="text-center mb-8">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
          Contrast or Same Tone?
        </h2>
        <p className="text-gray-600">
          How would you like your countertop to relate to your shutters?
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full max-w-3xl mb-6">
        {options.map((option) => (
          <Card
            key={option.value}
            className={`cursor-pointer transition-all duration-300 hover:shadow-lg ${
              value === option.value
                ? 'ring-2 ring-amber-500 bg-amber-50 shadow-lg'
                : 'hover:bg-gray-50'
            }`}
            onClick={() => onUpdate(option.value)}
          >
            <CardContent className="p-6 flex flex-col items-center text-center">
              <div
                className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-4 transition-colors ${
                  value === option.value
                    ? 'bg-amber-500 text-white'
                    : 'bg-gray-100 text-gray-600'
                }`}
              >
                {option.icon}
              </div>
              <h3 className="font-semibold text-lg mb-1">{option.label}</h3>
              <p className="text-sm text-gray-500">{option.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {value === 'contrast' && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6 max-w-lg"
        >
          <p className="text-sm text-green-700">
            <strong>Popular Choice!</strong> Contrast combinations like white shutters with gray or black countertops create a modern, striking look. We recommend avoiding dark colors on both backsplash and countertop as it can make the kitchen feel smaller.
          </p>
        </motion.div>
      )}

      {value === 'same_tone' && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6 max-w-lg"
        >
          <p className="text-sm text-blue-700">
            <strong>Elegant Choice!</strong> For same-tone designs, we recommend Statuario or Calcutta patterns with veins continuing from backsplash to countertop. This creates a seamless, luxurious look.
          </p>
        </motion.div>
      )}

      <div className="flex gap-4">
        <Button variant="outline" onClick={onPrev} className="flex items-center gap-2">
          <ArrowLeft className="w-4 h-4" />
          Back
        </Button>
        <Button
          onClick={onNext}
          disabled={!value}
          className="bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white flex items-center gap-2"
        >
          Continue
          <ArrowRight className="w-4 h-4" />
        </Button>
      </div>
    </motion.div>
  );
}
