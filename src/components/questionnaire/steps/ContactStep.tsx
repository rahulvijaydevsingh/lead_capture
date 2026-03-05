'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ArrowLeft, ArrowRight, Phone, Save, Loader2 } from 'lucide-react';
import { useQuestionnaireStore } from '@/lib/questionnaire-store';

interface ContactStepProps {
  value?: string;
  onUpdate: (value: string) => void;
  onNext: () => void;
  onPrev: () => void;
}

export function ContactStep({ value, onUpdate, onNext, onPrev }: ContactStepProps) {
  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const { leadId, setLeadId, data } = useQuestionnaireStore();

  // More lenient validation - accept any phone with at least 6 digits
  const phoneValue = value || '';
  const trimmedValue = phoneValue.trim();
  const hasMinimumDigits = trimmedValue.replace(/\D/g, '').length >= 6;
  const isValidForSave = trimmedValue.length > 0 && hasMinimumDigits;

  // Save partial lead to database
  const savePartialLead = async () => {
    if (!isValidForSave) return;

    setIsSaving(true);
    setSaveError(null);
    
    try {
      const response = await fetch('/api/leads/partial', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          leadId,
          phone: trimmedValue,
          questionnaireData: { ...data, contactNumber: trimmedValue },
          currentStep: 3, // We're on step 3 (contact step)
          completionStatus: 'partial'
        })
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.error || 'Failed to save');
      }

      // Store the lead ID for future updates
      if (result.lead?.id) {
        setLeadId(result.lead.id);
      }

      // Proceed to next step
      onNext();
    } catch (error) {
      console.error('Error saving partial lead:', error);
      setSaveError(error instanceof Error ? error.message : 'Failed to save your information');
    } finally {
      setIsSaving(false);
    }
  };

  const handleContinue = () => {
    if (isValidForSave) {
      savePartialLead();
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
        <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center shadow-lg">
          <Save className="w-8 h-8 text-white" />
        </div>
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
          Save Your Progress
        </h2>
        <p className="text-gray-600 max-w-md">
          Enter your phone number to receive personalized recommendations and continue your journey
        </p>
      </div>

      <div className="w-full max-w-md mb-6">
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="phone" className="text-base font-medium flex items-center gap-2">
              <Phone className="w-4 h-4" />
              Phone Number
            </Label>
            <div className="flex gap-2">
              <div className="flex items-center px-4 bg-gray-100 border border-gray-200 rounded-lg">
                <span className="text-gray-600 font-medium">+91</span>
              </div>
              <Input
                id="phone"
                type="tel"
                placeholder="Enter your phone number"
                value={phoneValue}
                onChange={(e) => onUpdate(e.target.value.replace(/\D/g, '').slice(0, 15))}
                className="flex-1 text-lg h-12"
                maxLength={15}
              />
            </div>
            {trimmedValue && !hasMinimumDigits && (
              <p className="text-sm text-amber-600">Please enter at least 6 digits</p>
            )}
            {isValidForSave && (
              <p className="text-sm text-green-600">Your information will be saved securely</p>
            )}
          </div>
        </div>
      </div>

      {saveError && (
        <div className="w-full max-w-md mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-sm text-red-700">{saveError}</p>
        </div>
      )}

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6 max-w-md">
        <p className="text-sm text-blue-700">
          <strong>Why we need this:</strong> Your phone number helps us send you personalized material recommendations, price estimates, and schedule your showroom visit at your convenience.
        </p>
      </div>

      <div className="flex gap-4">
        <Button variant="outline" onClick={onPrev} className="flex items-center gap-2" disabled={isSaving}>
          <ArrowLeft className="w-4 h-4" />
          Back
        </Button>
        <Button
          onClick={handleContinue}
          disabled={!isValidForSave || isSaving}
          className="bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white flex items-center gap-2"
        >
          {isSaving ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Saving...
            </>
          ) : (
            <>
              Continue
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </Button>
      </div>
    </motion.div>
  );
}
