'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { CheckCircle, Sparkles, Phone, MapPin, Clock, Flame } from 'lucide-react';
import type { QuestionnaireData, Material, LeadScore } from '@/types';

interface SummaryStepProps {
  data: Partial<QuestionnaireData>;
  recommendations: Material[];
  leadScore: LeadScore | null;
  onStartOver: () => void;
}

export function SummaryStep({ data, recommendations, leadScore, onStartOver }: SummaryStepProps) {
  const getClassificationColor = (classification: string) => {
    switch (classification) {
      case 'HOT': return 'bg-red-500 text-white';
      case 'WARM': return 'bg-orange-500 text-white';
      case 'COOL': return 'bg-blue-500 text-white';
      default: return 'bg-gray-500 text-white';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-4xl mx-auto px-4 py-8"
    >
      {/* Success Header */}
      <div className="text-center mb-8">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 200 }}
          className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center shadow-lg"
        >
          <CheckCircle className="w-10 h-10 text-white" />
        </motion.div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Your Personalized Recommendations
        </h1>
        <p className="text-gray-600">
          Based on your preferences, here are our top suggestions
        </p>
      </div>

      {/* Quick Summary */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-amber-500" />
            Your Selection Summary
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {data.location && (
              <div>
                <p className="text-sm text-gray-500">Location</p>
                <p className="font-medium capitalize">{data.location.replace('_', ' ')}</p>
              </div>
            )}
            {data.colorPreference && (
              <div>
                <p className="text-sm text-gray-500">Color Preference</p>
                <p className="font-medium capitalize">{data.colorPreference.replace('_', ' ')}</p>
              </div>
            )}
            {data.kitchenLayout && (
              <div>
                <p className="text-sm text-gray-500">Kitchen Layout</p>
                <p className="font-medium capitalize">{data.kitchenLayout.replace('_', ' ')}</p>
              </div>
            )}
            {data.timeline && (
              <div>
                <p className="text-sm text-gray-500">Timeline</p>
                <p className="font-medium capitalize">{data.timeline.replace('_', ' ')}</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Lead Score (Internal - shown for demo) */}
      {leadScore && (
        <Card className="mb-6 border-amber-200 bg-amber-50">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-amber-700 font-medium">Lead Classification</p>
                <p className="text-xs text-amber-600">
                  Score: {leadScore.total} (M: {leadScore.money}, A: {leadScore.authority}, N: {leadScore.need})
                </p>
              </div>
              <Badge className={getClassificationColor(leadScore.classification)}>
                {leadScore.classification} LEAD
              </Badge>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Material Recommendations */}
      <h2 className="text-xl font-bold mb-4">Recommended Materials</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        {recommendations.slice(0, 6).map((material, index) => (
          <motion.div
            key={material.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className="h-full hover:shadow-lg transition-shadow">
              <div 
                className="h-32 bg-gradient-to-br from-gray-200 to-gray-300 rounded-t-lg"
                style={{
                  background: material.colorTone === 'light' 
                    ? 'linear-gradient(to bottom right, #f5f5f5, #e0e0e0)' 
                    : material.colorTone === 'dark'
                    ? 'linear-gradient(to bottom right, #333, #1a1a1a)'
                    : 'linear-gradient(to bottom right, #9ca3af, #6b7280)'
                }}
              />
              <CardContent className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="font-semibold">{material.name}</h3>
                    <p className="text-sm text-gray-500">{material.brand} • {material.type}</p>
                  </div>
                  {index === 0 && (
                    <Badge variant="secondary" className="bg-amber-100 text-amber-700">
                      Top Pick
                    </Badge>
                  )}
                </div>
                <p className="text-sm text-gray-600 mb-2">{material.description.slice(0, 80)}...</p>
                <div className="flex items-center justify-between">
                  <span className="font-bold text-amber-600">
                    ₹{material.priceRange.min} - ₹{material.priceRange.max}/sqft
                  </span>
                  {material.inStock ? (
                    <Badge variant="outline" className="text-green-600 border-green-600">
                      In Stock
                    </Badge>
                  ) : (
                    <Badge variant="outline" className="text-orange-600 border-orange-600">
                      {material.leadTime}d Lead
                    </Badge>
                  )}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Next Steps */}
      <Card className="bg-gradient-to-r from-amber-500 to-orange-600 text-white">
        <CardContent className="p-6">
          <h3 className="text-xl font-bold mb-4">What Happens Next?</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex items-start gap-3">
              <Phone className="w-6 h-6 mt-1" />
              <div>
                <p className="font-medium">We&apos;ll Call You</p>
                <p className="text-sm opacity-90">Within 24 hours to discuss your options</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <MapPin className="w-6 h-6 mt-1" />
              <div>
                <p className="font-medium">Visit Our Showroom</p>
                <p className="text-sm opacity-90">See and feel the actual materials</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Clock className="w-6 h-6 mt-1" />
              <div>
                <p className="font-medium">Get Your Quote</p>
                <p className="text-sm opacity-90">Detailed pricing for your project</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Urgency Banner for Hot Leads */}
      {leadScore?.classification === 'HOT' && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mt-6"
        >
          <Card className="bg-red-50 border-red-200">
            <CardContent className="p-4 flex items-center gap-4">
              <Flame className="w-8 h-8 text-red-500" />
              <div>
                <p className="font-bold text-red-700">Priority Service Activated!</p>
                <p className="text-sm text-red-600">
                  Based on your urgent timeline, we&apos;ve prioritized your request. Expect a call within 2 hours!
                </p>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}

      <div className="mt-8 text-center">
        <Button variant="outline" onClick={onStartOver}>
          Start Over
        </Button>
      </div>
    </motion.div>
  );
}
