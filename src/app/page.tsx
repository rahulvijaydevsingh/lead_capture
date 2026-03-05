'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { 
  ClipboardList, 
  MessageCircle, 
  Sparkles, 
  Phone, 
  MapPin,
  Clock,
  Shield,
  Flame,
  Settings
} from 'lucide-react';
import { QuestionnaireWizard } from '@/components/questionnaire/QuestionnaireWizard';
import { ChatWindow } from '@/components/chat/ChatWindow';
import { AdminDashboard } from '@/components/admin/AdminDashboard';

export default function Home() {
  const [activeTab, setActiveTab] = useState('questionnaire');
  const [showAdmin, setShowAdmin] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-hero">
      {/* Header */}
      <header className="bg-white/90 backdrop-blur-md border-b border-gold/20 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            {/* Logo Section */}
            <div className="flex items-center gap-3">
              <div className="relative w-14 h-14 md:w-16 md:h-16">
                <Image
                  src="/logo-full.png"
                  alt="Maharaja Marble & Granites"
                  fill
                  className="object-contain"
                  priority
                />
              </div>
              <div className="hidden sm:block">
                <h1 className="text-xl md:text-2xl font-serif font-bold text-burgundy tracking-wide">
                  MAHARAJA
                </h1>
                <p className="text-xs md:text-sm text-gold font-medium -mt-1">
                  MARBLE & GRANITES
                </p>
              </div>
            </div>
            
            {/* Contact Info */}
            <div className="flex items-center gap-3 md:gap-4">
              <a href="tel:+918699231213" className="flex items-center gap-2 group">
                <Badge 
                  variant="outline" 
                  className="flex items-center gap-1.5 hover:bg-burgundy hover:text-white border-burgundy/30 text-burgundy transition-all cursor-pointer text-xs md:text-sm px-2 md:px-3"
                >
                  <Phone className="w-3 h-3 md:w-4 md:h-4" />
                  <span className="hidden md:inline">+91 86992 31213</span>
                  <span className="md:hidden">Call</span>
                </Badge>
              </a>
              <a href="https://maps.app.goo.gl/9gm5zhXKV21Fmihp6" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 group">
                <Badge 
                  variant="outline" 
                  className="flex items-center gap-1.5 hover:bg-gold hover:text-burgundy border-gold/30 text-burgundy transition-all cursor-pointer text-xs md:text-sm px-2 md:px-3"
                >
                  <MapPin className="w-3 h-3 md:w-4 md:h-4" />
                  <span className="hidden md:inline">Visit Showroom</span>
                  <span className="md:hidden">Visit</span>
                </Badge>
              </a>
              {/* Admin Button - Click 5 times to access */}
              <Button
                variant="ghost"
                size="sm"
                className="text-gray-400 hover:text-burgundy"
                onClick={() => setShowAdmin(true)}
              >
                <Settings className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Admin Dashboard Modal */}
      <AdminDashboard isOpen={showAdmin} onClose={() => setShowAdmin(false)} />

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-4 md:py-6">
        {/* Hero Section - Compact */}
        <div className="text-center mb-4">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-2"
          >
            <span className="inline-block px-3 py-1 bg-burgundy/10 text-burgundy rounded-full text-xs font-medium">
              Premium Natural Stone Supplier
            </span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-2xl md:text-4xl font-serif font-bold text-burgundy mb-2"
          >
            Premium Countertops for{' '}
            <span className="text-gold">Your Dream Kitchen</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-gray-600 text-sm md:text-base"
          >
            Serving homeowners, designers, architects & builders with{' '}
            <span className="text-burgundy font-semibold">Marble, Quartz, Granite, Onyx & Natural Stones</span>
          </motion.p>
        </div>

        {/* Features - Compact */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="grid grid-cols-4 gap-2 mb-4"
        >
          {[
            { icon: Flame, label: 'Heat\nResistant', color: 'text-gold' },
            { icon: Shield, label: 'Stain\nFree', color: 'text-burgundy' },
            { icon: Clock, label: 'Quick\nDelivery', color: 'text-gold' },
            { icon: Sparkles, label: 'Premium\nQuality', color: 'text-burgundy' },
          ].map((feature) => (
            <Card 
              key={feature.label} 
              className="bg-white/80 border-cream-dark group"
            >
              <CardContent className="p-2 text-center">
                <feature.icon className={`w-5 h-5 mx-auto mb-1 ${feature.color}`} />
                <p className="font-serif text-[10px] md:text-xs text-burgundy whitespace-pre-line leading-tight">{feature.label}</p>
              </CardContent>
            </Card>
          ))}
        </motion.div>

        {/* Main Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full max-w-lg mx-auto grid-cols-2 mb-8 bg-white/80 border border-cream-dark h-auto p-1">
              <TabsTrigger 
                value="questionnaire" 
                className="flex items-center gap-2 data-[state=active]:bg-burgundy data-[state=active]:text-white text-burgundy font-medium py-2.5"
              >
                <ClipboardList className="w-4 h-4" />
                Material Selector
              </TabsTrigger>
              <TabsTrigger 
                value="chat" 
                className="flex items-center gap-2 data-[state=active]:bg-gold data-[state=active]:text-burgundy text-burgundy font-medium py-2.5"
              >
                <MessageCircle className="w-4 h-4" />
                Talk to Expert
              </TabsTrigger>
            </TabsList>

            <TabsContent value="questionnaire" className="mt-0">
              <Card className="bg-white/90 backdrop-blur-sm border-0 shadow-xl border border-cream-dark">
                <CardContent className="p-4 md:p-6">
                  <QuestionnaireWizard />
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="chat" className="mt-0">
              <div className="max-w-2xl mx-auto">
                <ChatWindow />
              </div>
            </TabsContent>
          </Tabs>
        </motion.div>

        {/* Material Types */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-16"
        >
          <h3 className="text-2xl md:text-3xl font-serif font-bold text-center text-burgundy mb-8">
            Our Material Collections
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { 
                name: 'Quartz', 
                price: '₹400 - ₹900/sqft', 
                gradient: 'from-purple-50 to-purple-100',
                border: 'hover:border-purple-300',
                desc: 'Non-porous, stain resistant'
              },
              { 
                name: 'Granite', 
                price: '₹180 - ₹400/sqft', 
                gradient: 'from-gray-50 to-gray-200',
                border: 'hover:border-gray-400',
                desc: 'Natural, heat resistant'
              },
              { 
                name: 'Marble', 
                price: '₹500 - ₹2000/sqft', 
                gradient: 'from-white to-cream-dark',
                border: 'hover:border-gold',
                desc: 'Timeless elegance'
              },
              { 
                name: 'Onyx', 
                price: '₹2000 - ₹4000/sqft', 
                gradient: 'from-amber-50 to-amber-100',
                border: 'hover:border-amber-400',
                desc: 'Luxury decorative'
              },
            ].map((material) => (
              <Card 
                key={material.name}
                className={`bg-gradient-to-br ${material.gradient} cursor-pointer hover:shadow-lg transition-all border-cream-dark ${material.border} group`}
              >
                <CardContent className="p-4">
                  <h4 className="font-serif font-bold text-lg text-burgundy group-hover:text-gold transition-colors">
                    {material.name}
                  </h4>
                  <p className="text-sm text-gray-600 mb-2">{material.desc}</p>
                  <p className="text-xs font-medium text-gold">{material.price}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="bg-burgundy text-white mt-16">
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="relative w-14 h-14">
                  <Image
                    src="/logo-full.png"
                    alt="Maharaja Marble & Granites"
                    fill
                    className="object-contain"
                  />
                </div>
                <div>
                  <span className="font-serif font-bold text-lg text-white">MAHARAJA</span>
                  <p className="text-xs text-gold">MARBLE & GRANITES</p>
                </div>
              </div>
              <p className="text-gold text-sm mb-2 font-medium">
                High Quality, That Creates Impressions
              </p>
              <p className="text-gray-300 text-sm">
                Premium natural stone supplier for homeowners, interior designers, architects & builders.
              </p>
            </div>
            
            {/* Materials */}
            <div>
              <h4 className="font-serif font-semibold mb-4 text-gold">Materials</h4>
              <ul className="space-y-2 text-sm text-gray-300">
                <li className="hover:text-gold transition-colors cursor-pointer">Marble</li>
                <li className="hover:text-gold transition-colors cursor-pointer">Quartz</li>
                <li className="hover:text-gold transition-colors cursor-pointer">Granite</li>
                <li className="hover:text-gold transition-colors cursor-pointer">Onyx</li>
                <li className="hover:text-gold transition-colors cursor-pointer">Quartzite</li>
              </ul>
            </div>
            
            {/* Services */}
            <div>
              <h4 className="font-serif font-semibold mb-4 text-gold">Services</h4>
              <ul className="space-y-2 text-sm text-gray-300">
                <li className="hover:text-gold transition-colors cursor-pointer">Material Selection</li>
                <li className="hover:text-gold transition-colors cursor-pointer">Site Measurement</li>
                <li className="hover:text-gold transition-colors cursor-pointer">Custom Fabrication</li>
                <li className="hover:text-gold transition-colors cursor-pointer">Installation</li>
              </ul>
            </div>
            
            {/* Contact */}
            <div>
              <h4 className="font-serif font-semibold mb-4 text-gold">Contact Us</h4>
              <ul className="space-y-3 text-sm text-gray-300">
                <li className="flex items-center gap-2 hover:text-gold transition-colors">
                  <Phone className="w-4 h-4 text-gold" />
                  <a href="tel:+918699231213">+91 86992 31213</a>
                </li>
                <li className="flex items-center gap-2 hover:text-gold transition-colors">
                  <MapPin className="w-4 h-4 text-gold" />
                  <a href="https://maps.app.goo.gl/9gm5zhXKV21Fmihp6" target="_blank" rel="noopener noreferrer" className="hover:text-gold-light">Visit Our Showroom</a>
                </li>
                <li className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-gold" />
                  <span>Mon-Sat: 10AM - 7PM</span>
                </li>
              </ul>
            </div>
          </div>
          
          {/* Copyright */}
          <div className="border-t border-burgundy-light mt-8 pt-8 text-center text-sm text-gray-400">
            <p>© 2025 Maharaja Marble & Granites. All rights reserved.</p>
            <p className="mt-1">
              <a href="https://maharajamarble.com" className="text-gold hover:text-gold-light transition-colors">
                maharajamarble.com
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
