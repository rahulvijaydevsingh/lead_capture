'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { CheckCircle, Clock, HelpCircle, ArrowLeft, ArrowRight } from 'lucide-react';
import type { ShutterStatus } from '@/types';

interface ShutterStatusStepProps {
  value?: ShutterStatus;
  onUpdate: (value: ShutterStatus) => void;
  onNext: () => void;
  onPrev: () => void;
}

export function ShutterStatusStep({ value, onUpdate, onNext, onPrev }: ShutterStatusStepProps) {
  const options: { value: ShutterStatus; label: string; icon: React.ReactNode; description: string }[] = [
    {
      value: 'finalized',
      label: 'Yes, Finalized',
      icon: <CheckCircle className="w-8 h-8" />,
      description: 'I have the exact color/sample ready',
    },
    {
      value: 'in_production',
      label: 'Kitchen in Production',
      icon: <Clock className="w-8 h-8" />,
      description: 'Kitchen is being manufactured',
    },
    {
      value: 'not_finalized',
      label: 'Not Yet Decided',
      icon: <HelpCircle className="w-8 h-8" />,
      description: 'Still exploring options',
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
          Have you finalized your kitchen shutter color?
        </h2>
        <p className="text-gray-600">
          This helps us suggest complementary countertop colors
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

      {value === 'finalized' && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6 max-w-lg"
        >
          <p className="text-sm text-green-700">
            <strong>Great!</strong> Since you&apos;ve finalized your shutter color, we can recommend countertop colors that create the perfect contrast or complement your kitchen theme.
          </p>
        </motion.div>
      )}

      {value === 'in_production' && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-6 max-w-lg"
        >
          <p className="text-sm text-amber-700">
            <strong>Good to know!</strong> Since your kitchen is in production, you&apos;ll need materials soon. We can prioritize showing you items with quick delivery times.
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
