'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Home, TreePine, ArrowLeft, ArrowRight } from 'lucide-react';
import type { IndoorOutdoor } from '@/types';

interface IndoorOutdoorStepProps {
  value?: IndoorOutdoor;
  onUpdate: (value: IndoorOutdoor) => void;
  onNext: () => void;
  onPrev: () => void;
}

export function IndoorOutdoorStep({ value, onUpdate, onNext, onPrev }: IndoorOutdoorStepProps) {
  const options: { value: IndoorOutdoor; label: string; icon: React.ReactNode; description: string }[] = [
    {
      value: 'indoor',
      label: 'Indoor Kitchen',
      icon: <Home className="w-8 h-8" />,
      description: 'Standard kitchen inside your home',
    },
    {
      value: 'outdoor',
      label: 'Outdoor Kitchen',
      icon: <TreePine className="w-8 h-8" />,
      description: 'Open kitchen, terrace or balcony',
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
          Where is your kitchen located?
        </h2>
        <p className="text-gray-600">
          This helps us recommend materials suitable for your environment
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-lg mb-8">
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

      {value === 'outdoor' && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6 max-w-lg"
        >
          <p className="text-sm text-blue-700">
            <strong>Note:</strong> For outdoor kitchens, we recommend Granite or Quartzite as they are UV resistant and can withstand weather conditions. Quartz is not suitable for outdoor use.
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
