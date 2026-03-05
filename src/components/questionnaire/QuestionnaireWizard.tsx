'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { useQuestionnaireStore } from '@/lib/questionnaire-store';
import { calculateLeadScore } from '@/lib/leadScoring';
import { getMaterials, getRecommendations } from '@/lib/products';
import type { QuestionnaireData, Material, LeadScore } from '@/types';
import { RefreshCw, AlertCircle } from 'lucide-react';

// Step Components
import { WelcomeStep } from './steps/WelcomeStep';
import { IndoorOutdoorStep } from './steps/IndoorOutdoorStep';
import { ColorPreferenceStep } from './steps/ColorPreferenceStep';
import { ContactStep } from './steps/ContactStep';
import { TextureStep } from './steps/TextureStep';
import { ShutterStatusStep } from './steps/ShutterStatusStep';
import { DesignToneStep } from './steps/DesignToneStep';
import { KitchenLayoutStep } from './steps/KitchenLayoutStep';
import { BacksplashStep } from './steps/BacksplashStep';
import { TimelineStep } from './steps/TimelineStep';
import { ProjectTypeStep } from './steps/ProjectTypeStep';
import { WhatMattersStep } from './steps/WhatMattersStep';
import { BrandPreferenceStep } from './steps/BrandPreferenceStep';
import { ContractorStep } from './steps/ContractorStep';
import { ConcernsStep } from './steps/ConcernsStep';
import { ContactPreferenceStep } from './steps/ContactPreferenceStep';
import { SummaryStep } from './steps/SummaryStep';

interface QuestionnaireWizardProps {
  onComplete?: (data: Partial<QuestionnaireData>, recommendations: Material[], score: LeadScore) => void;
}

const STEPS = [
  { id: 'welcome', title: 'Welcome' },
  { id: 'location', title: 'Location' },
  { id: 'color', title: 'Color' },
  { id: 'contact', title: 'Contact' },
  { id: 'texture', title: 'Texture' },
  { id: 'shutter', title: 'Shutter' },
  { id: 'design', title: 'Design' },
  { id: 'layout', title: 'Layout' },
  { id: 'backsplash', title: 'Backsplash' },
  { id: 'timeline', title: 'Timeline' },
  { id: 'project', title: 'Project' },
  { id: 'matters', title: 'Priorities' },
  { id: 'brand', title: 'Brand' },
  { id: 'contractor', title: 'Contractor' },
  { id: 'concerns', title: 'Concerns' },
  { id: 'contact_pref', title: 'Contact' },
  { id: 'summary', title: 'Summary' },
];

export function QuestionnaireWizard({ onComplete }: QuestionnaireWizardProps) {
  const { data, currentStep, updateData, nextStep, prevStep, reset, isCompleted, complete, leadId, setLeadId } = useQuestionnaireStore();
  const [recommendations, setRecommendations] = useState<Material[]>([]);
  const [leadScore, setLeadScore] = useState<LeadScore | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const progress = (currentStep / (STEPS.length - 1)) * 100;

  // Update partial lead whenever step changes (after step 3 where phone is captured)
  const updatePartialLead = useCallback(async (step: number, questionnaireData: Partial<QuestionnaireData>) => {
    if (!leadId) return; // No lead to update yet
    
    try {
      await fetch('/api/leads/partial', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          leadId,
          questionnaireData,
          currentStep: step,
          completionStatus: 'partial'
        })
      });
    } catch (error) {
      console.error('Error updating partial lead:', error);
    }
  }, [leadId]);

  // Fetch recommendations when reaching summary
  useEffect(() => {
    if (currentStep === STEPS.length - 1 && !isCompleted) {
      submitLead();
    }
  }, [currentStep, isCompleted]);

  // Update lead progress on step change
  useEffect(() => {
    if (leadId && currentStep > 3 && currentStep < STEPS.length - 1) {
      updatePartialLead(currentStep, data);
    }
  }, [currentStep, leadId, data, updatePartialLead]);

  const submitLead = async () => {
    setIsSubmitting(true);
    setSubmitError(null);
    try {
      // First get recommendations
      const materials = await getMaterials();
      const recs = getRecommendations(materials, data);
      const recommendedMaterialIds = recs.slice(0, 5).map((r) => r.material.id);
      
      // Calculate final score
      const score = calculateLeadScore(data);
      
      // If we have a leadId, update it to completed
      if (leadId) {
        const response = await fetch('/api/leads/partial', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            leadId,
            completionStatus: 'completed',
            questionnaireData: data,
            currentStep: STEPS.length - 1
          }),
        });
        const result = await response.json();
        
        if (!response.ok) {
          throw new Error(result.error || 'Failed to save');
        }
      } else {
        // Fallback: create a completed lead
        const response = await fetch('/api/leads', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ data }),
        });
        const result = await response.json();
        
        if (!response.ok) {
          throw new Error(result.error || 'Failed to submit');
        }
        
        if (result.lead?.id) {
          setLeadId(result.lead.id);
        }
      }
      
      setRecommendations(recs.slice(0, 6).map((r) => r.material));
      setLeadScore(score);
      complete();
      
    } catch (error) {
      console.error('Error submitting lead:', error);
      setSubmitError(error instanceof Error ? error.message : 'Failed to save your information. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleStartOver = () => {
    reset();
    setRecommendations([]);
    setLeadScore(null);
    setSubmitError(null);
  };
  
  const retrySubmit = () => {
    setSubmitError(null);
    submitLead();
  };

  const renderStep = () => {
    switch (currentStep) {
      case 0:
        return <WelcomeStep onNext={nextStep} />;
      case 1:
        return (
          <IndoorOutdoorStep
            value={data.location}
            onUpdate={(value) => updateData({ location: value })}
            onNext={nextStep}
            onPrev={prevStep}
          />
        );
      case 2:
        return (
          <ColorPreferenceStep
            value={data.colorPreference}
            onUpdate={(value) => updateData({ colorPreference: value })}
            onNext={nextStep}
            onPrev={prevStep}
          />
        );
      case 3:
        return (
          <ContactStep
            value={data.contactNumber}
            onUpdate={(value) => updateData({ contactNumber: value })}
            onNext={nextStep}
            onPrev={prevStep}
          />
        );
      case 4:
        return (
          <TextureStep
            value={data.texturePreference}
            onUpdate={(value) => updateData({ texturePreference: value })}
            onNext={nextStep}
            onPrev={prevStep}
          />
        );
      case 5:
        return (
          <ShutterStatusStep
            value={data.shutterStatus}
            onUpdate={(value) => updateData({ shutterStatus: value })}
            onNext={nextStep}
            onPrev={prevStep}
          />
        );
      case 6:
        return (
          <DesignToneStep
            value={data.designTone}
            onUpdate={(value) => updateData({ designTone: value })}
            onNext={nextStep}
            onPrev={prevStep}
          />
        );
      case 7:
        return (
          <KitchenLayoutStep
            value={data.kitchenLayout}
            onUpdate={(value) => updateData({ kitchenLayout: value })}
            onNext={nextStep}
            onPrev={prevStep}
          />
        );
      case 8:
        return (
          <BacksplashStep
            value={data.backsplashChoice}
            onUpdate={(value) => updateData({ backsplashChoice: value })}
            onNext={nextStep}
            onPrev={prevStep}
          />
        );
      case 9:
        return (
          <TimelineStep
            value={data.timeline}
            onUpdate={(value) => updateData({ timeline: value })}
            onNext={nextStep}
            onPrev={prevStep}
          />
        );
      case 10:
        return (
          <ProjectTypeStep
            value={data.projectType}
            onUpdate={(value) => updateData({ projectType: value })}
            onNext={nextStep}
            onPrev={prevStep}
          />
        );
      case 11:
        return (
          <WhatMattersStep
            value={data.whatMattersMost}
            onUpdate={(value) => updateData({ whatMattersMost: value })}
            onNext={nextStep}
            onPrev={prevStep}
          />
        );
      case 12:
        return (
          <BrandPreferenceStep
            value={data.brandPreferences}
            onUpdate={(value) => updateData({ brandPreferences: value })}
            onNext={nextStep}
            onPrev={prevStep}
          />
        );
      case 13:
        return (
          <ContractorStep
            hasContractor={data.hasContractor}
            contractorName={data.contractorContact?.split(',')[0]}
            contractorContact={data.contractorContact?.split(',')[1]}
            onUpdate={(d) => updateData({
              hasContractor: d.hasContractor,
              contractorContact: d.contractorName && d.contractorContact 
                ? `${d.contractorName},${d.contractorContact}` 
                : undefined,
            })}
            onNext={nextStep}
            onPrev={prevStep}
          />
        );
      case 14:
        return (
          <ConcernsStep
            value={data.concerns}
            onUpdate={(value) => updateData({ concerns: value })}
            onNext={nextStep}
            onPrev={prevStep}
          />
        );
      case 15:
        return (
          <ContactPreferenceStep
            preference={data.contactPreference}
            name={data.name}
            email={data.email}
            onUpdate={(d) => updateData(d)}
            onNext={nextStep}
            onPrev={prevStep}
          />
        );
      case 16:
        // Show error state if submission failed
        if (submitError) {
          return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] px-4">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-red-100 flex items-center justify-center">
                <AlertCircle className="w-8 h-8 text-red-500" />
              </div>
              <h2 className="text-xl font-bold text-gray-900 mb-2">Something went wrong</h2>
              <p className="text-gray-600 text-center mb-6 max-w-md">{submitError}</p>
              <div className="flex gap-4">
                <Button variant="outline" onClick={handleStartOver}>
                  Start Over
                </Button>
                <Button onClick={retrySubmit} className="flex items-center gap-2">
                  <RefreshCw className="w-4 h-4" />
                  Try Again
                </Button>
              </div>
            </div>
          );
        }
        if (isSubmitting) {
          return (
            <div className="flex flex-col items-center justify-center min-h-[60vh]">
              <div className="animate-spin w-12 h-12 border-4 border-amber-500 border-t-transparent rounded-full mb-4" />
              <p className="text-gray-600">Preparing your personalized recommendations...</p>
            </div>
          );
        }
        return (
          <SummaryStep
            data={data}
            recommendations={recommendations}
            leadScore={leadScore}
            onStartOver={handleStartOver}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      {/* Progress Bar (hidden on welcome and summary) */}
      {currentStep > 0 && currentStep < STEPS.length - 1 && (
        <div className="mb-8 px-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-500">Step {currentStep} of {STEPS.length - 1}</span>
            <span className="text-sm text-gray-500">{STEPS[currentStep].title}</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>
      )}

      {/* Step Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
        >
          {renderStep()}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
