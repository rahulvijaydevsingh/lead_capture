'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import type { MaterialBrand } from '@/types';

interface BrandPreferenceStepProps {
  value?: MaterialBrand[];
  onUpdate: (value: MaterialBrand[]) => void;
  onNext: () => void;
  onPrev: () => void;
}

const BRANDS: { value: MaterialBrand; description: string }[] = [
  { value: 'AGL', description: 'Asian Granito - Premium quality' },
  { value: 'Paradigm', description: 'Luxury designs' },
  { value: 'Qroz', description: 'Quality quartz' },
  { value: 'Kalinga', description: 'Value for money' },
  { value: 'GLOBAL', description: 'Natural stone specialist' },
  { value: 'Imported', description: 'International brands' },
];

export function BrandPreferenceStep({ value = [], onUpdate, onNext, onPrev }: BrandPreferenceStepProps) {
  const toggleBrand = (brand: MaterialBrand) => {
    if (value.includes(brand)) {
      onUpdate(value.filter((v) => v !== brand));
    } else {
      onUpdate([...value, brand]);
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
          Any brand preferences?
        </h2>
        <p className="text-gray-600">
          Select brands you prefer or have been recommended (optional)
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 w-full max-w-2xl mb-6">
        {BRANDS.map((brand) => (
          <Card
            key={brand.value}
            className={`cursor-pointer transition-all duration-300 hover:shadow-lg ${
              value.includes(brand.value)
                ? 'ring-2 ring-amber-500 bg-amber-50 shadow-lg'
                : 'hover:bg-gray-50'
            }`}
            onClick={() => toggleBrand(brand.value)}
          >
            <CardContent className="p-4 text-center">
              <h3 className="font-bold text-lg">{brand.value}</h3>
              <p className="text-xs text-gray-500">{brand.description}</p>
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
