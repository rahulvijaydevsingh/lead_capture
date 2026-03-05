'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowLeft, ArrowRight, LayoutGrid, Square, Columns2, Circle, Rows3, HelpCircle } from 'lucide-react';
import type { KitchenLayout } from '@/types';

interface KitchenLayoutStepProps {
  value?: KitchenLayout;
  onUpdate: (value: KitchenLayout) => void;
  onNext: () => void;
  onPrev: () => void;
}

export function KitchenLayoutStep({ value, onUpdate, onNext, onPrev }: KitchenLayoutStepProps) {
  const options: { value: KitchenLayout; label: string; icon: React.ReactNode; description: string }[] = [
    {
      value: 'l_shape',
      label: 'L-Shaped',
      icon: <LayoutGrid className="w-8 h-8" />,
      description: 'Two walls forming an L',
    },
    {
      value: 'u_shape',
      label: 'U-Shaped',
      icon: <Square className="w-8 h-8" />,
      description: 'Three walls of cabinets',
    },
    {
      value: 'straight',
      label: 'Straight / Parallel',
      icon: <Columns2 className="w-8 h-8" />,
      description: 'Single or two parallel walls',
    },
    {
      value: 'island',
      label: 'With Island',
      icon: <Circle className="w-8 h-8" />,
      description: 'Kitchen with center island',
    },
    {
      value: 'parallel',
      label: 'Parallel',
      icon: <Rows3 className="w-8 h-8" />,
      description: 'Two parallel counters',
    },
    {
      value: 'other',
      label: 'Other / Not Sure',
      icon: <HelpCircle className="w-8 h-8" />,
      description: 'Custom layout or exploring',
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
          What&apos;s your kitchen layout?
        </h2>
        <p className="text-gray-600">
          This helps us estimate material quantity needed
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 w-full max-w-3xl mb-6">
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
            <CardContent className="p-4 flex flex-col items-center text-center">
              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center mb-3 transition-colors ${
                  value === option.value
                    ? 'bg-amber-500 text-white'
                    : 'bg-gray-100 text-gray-600'
                }`}
              >
                {option.icon}
              </div>
              <h3 className="font-semibold text-sm mb-1">{option.label}</h3>
              <p className="text-xs text-gray-500">{option.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {value === 'island' && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-purple-50 border border-purple-200 rounded-lg p-4 mb-6 max-w-lg"
        >
          <p className="text-sm text-purple-700">
            <strong>Premium Kitchen!</strong> Island kitchens offer fantastic design opportunities. We recommend premium materials like Statuario quartz or quartzite for the island to create a stunning focal point.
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
