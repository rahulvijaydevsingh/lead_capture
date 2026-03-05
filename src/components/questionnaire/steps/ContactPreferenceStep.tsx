'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ArrowLeft, ArrowRight, MessageCircle, Phone, Mail, MapPin } from 'lucide-react';
import type { ContactPreference } from '@/types';

interface ContactPreferenceStepProps {
  preference?: ContactPreference;
  name?: string;
  email?: string;
  onUpdate: (data: { contactPreference?: ContactPreference; name?: string; email?: string }) => void;
  onNext: () => void;
  onPrev: () => void;
}

export function ContactPreferenceStep({ preference, name, email, onUpdate, onNext, onPrev }: ContactPreferenceStepProps) {
  const options: { value: ContactPreference; label: string; icon: React.ReactNode }[] = [
    { value: 'whatsapp', label: 'WhatsApp', icon: <MessageCircle className="w-6 h-6" /> },
    { value: 'call', label: 'Phone Call', icon: <Phone className="w-6 h-6" /> },
    { value: 'email', label: 'Email', icon: <Mail className="w-6 h-6" /> },
    { value: 'showroom_visit', label: 'Showroom Visit', icon: <MapPin className="w-6 h-6" /> },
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
          How should we contact you?
        </h2>
        <p className="text-gray-600">
          Choose your preferred contact method
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 w-full max-w-2xl mb-6">
        {options.map((option) => (
          <Card
            key={option.value}
            className={`cursor-pointer transition-all duration-300 hover:shadow-lg ${
              preference === option.value
                ? 'ring-2 ring-amber-500 bg-amber-50 shadow-lg'
                : 'hover:bg-gray-50'
            }`}
            onClick={() => onUpdate({ contactPreference: option.value })}
          >
            <CardContent className="p-4 flex flex-col items-center text-center">
              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center mb-2 transition-colors ${
                  preference === option.value
                    ? 'bg-amber-500 text-white'
                    : 'bg-gray-100 text-gray-600'
                }`}
              >
                {option.icon}
              </div>
              <span className="font-medium text-sm">{option.label}</span>
            </CardContent>
          </Card>
        ))}
      </div>

      {preference && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md space-y-4 mb-6"
        >
          <div className="space-y-2">
            <Label htmlFor="name">Your Name</Label>
            <Input
              id="name"
              placeholder="Enter your name"
              value={name || ''}
              onChange={(e) => onUpdate({ name: e.target.value })}
            />
          </div>
          {preference === 'email' && (
            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>
              <Input
                id="email"
                type="email"
                placeholder="Enter your email"
                value={email || ''}
                onChange={(e) => onUpdate({ email: e.target.value })}
              />
            </div>
          )}
        </motion.div>
      )}

      <div className="flex gap-4">
        <Button variant="outline" onClick={onPrev} className="flex items-center gap-2">
          <ArrowLeft className="w-4 h-4" />
          Back
        </Button>
        <Button
          onClick={onNext}
          disabled={!preference}
          className="bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white flex items-center gap-2"
        >
          See My Recommendations
          <ArrowRight className="w-4 h-4" />
        </Button>
      </div>
    </motion.div>
  );
}
