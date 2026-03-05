'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ArrowLeft, ArrowRight, User, Users } from 'lucide-react';

interface ContractorStepProps {
  hasContractor?: boolean;
  contractorName?: string;
  contractorContact?: string;
  onUpdate: (data: { hasContractor?: boolean; contractorName?: string; contractorContact?: string }) => void;
  onNext: () => void;
  onPrev: () => void;
}

export function ContractorStep({ hasContractor, contractorName, contractorContact, onUpdate, onNext, onPrev }: ContractorStepProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="flex flex-col items-center justify-center min-h-[60vh] px-4"
    >
      <div className="text-center mb-8">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
          Working with a kitchen designer or contractor?
        </h2>
        <p className="text-gray-600">
          This helps us coordinate with them (optional)
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-lg mb-6">
        <Card
          className={`cursor-pointer transition-all duration-300 hover:shadow-lg ${
            hasContractor === true
              ? 'ring-2 ring-amber-500 bg-amber-50 shadow-lg'
              : 'hover:bg-gray-50'
          }`}
          onClick={() => onUpdate({ hasContractor: true })}
        >
          <CardContent className="p-6 flex flex-col items-center text-center">
            <Users className="w-12 h-12 text-amber-600 mb-3" />
            <h3 className="font-semibold">Yes, I have one</h3>
          </CardContent>
        </Card>
        <Card
          className={`cursor-pointer transition-all duration-300 hover:shadow-lg ${
            hasContractor === false
              ? 'ring-2 ring-amber-500 bg-amber-50 shadow-lg'
              : 'hover:bg-gray-50'
          }`}
          onClick={() => onUpdate({ hasContractor: false, contractorName: undefined, contractorContact: undefined })}
        >
          <CardContent className="p-6 flex flex-col items-center text-center">
            <User className="w-12 h-12 text-gray-400 mb-3" />
            <h3 className="font-semibold">No, managing myself</h3>
          </CardContent>
        </Card>
      </div>

      {hasContractor && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md space-y-4 mb-6"
        >
          <div className="space-y-2">
            <Label htmlFor="contractorName">Contractor/Designer Name (Optional)</Label>
            <Input
              id="contractorName"
              placeholder="Enter name"
              value={contractorName || ''}
              onChange={(e) => onUpdate({ contractorName: e.target.value })}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="contractorContact">Contact Number (Optional)</Label>
            <Input
              id="contractorContact"
              placeholder="Enter phone number"
              value={contractorContact || ''}
              onChange={(e) => onUpdate({ contractorContact: e.target.value })}
            />
          </div>
          <p className="text-sm text-gray-500">
            We can coordinate with them directly for measurements and installation preferences.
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
          disabled={hasContractor === undefined}
          className="bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white flex items-center gap-2"
        >
          Continue
          <ArrowRight className="w-4 h-4" />
        </Button>
      </div>
    </motion.div>
  );
}
