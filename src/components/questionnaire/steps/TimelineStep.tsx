'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowLeft, ArrowRight, Zap, Clock, Calendar, Hourglass, Compass } from 'lucide-react';
import type { Timeline } from '@/types';

interface TimelineStepProps {
  value?: Timeline;
  onUpdate: (value: Timeline) => void;
  onNext: () => void;
  onPrev: () => void;
}

export function TimelineStep({ value, onUpdate, onNext, onPrev }: TimelineStepProps) {
  const options: { value: Timeline; label: string; icon: React.ReactNode; description: string; urgent?: boolean }[] = [
    {
      value: 'within_1_week',
      label: 'Within 1 Week',
      icon: <Zap className="w-8 h-8" />,
      description: 'Need it urgently',
      urgent: true,
    },
    {
      value: 'within_2_4_weeks',
      label: '2-4 Weeks',
      icon: <Clock className="w-8 h-8" />,
      description: 'Within a month',
    },
    {
      value: 'within_1_2_months',
      label: '1-2 Months',
      icon: <Calendar className="w-8 h-8" />,
      description: 'Planning ahead',
    },
    {
      value: 'within_3_months',
      label: '3+ Months',
      icon: <Hourglass className="w-8 h-8" />,
      description: 'Early stage planning',
    },
    {
      value: 'just_exploring',
      label: 'Just Exploring',
      icon: <Compass className="w-8 h-8" />,
      description: 'Gathering ideas',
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
          When do you need the material?
        </h2>
        <p className="text-gray-600">
          This helps us prioritize available stock for you
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 w-full max-w-3xl mb-6">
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
                    : option.urgent
                    ? 'bg-red-100 text-red-600'
                    : 'bg-gray-100 text-gray-600'
                }`}
              >
                {option.icon}
              </div>
              <h3 className={`font-semibold text-sm mb-1 ${option.urgent ? 'text-red-600' : ''}`}>
                {option.label}
              </h3>
              <p className="text-xs text-gray-500">{option.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {value === 'within_1_week' && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6 max-w-lg"
        >
          <p className="text-sm text-red-700">
            <strong>Urgent Order!</strong> We&apos;ll prioritize showing you materials currently in stock with quick delivery. Our team will fast-track your request for immediate assistance.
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
