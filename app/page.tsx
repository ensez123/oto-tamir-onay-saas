import React from 'react';
import Navbar from '@/components/landing/Navbar';
import HeroSection from '@/components/landing/HeroSection';
import IndustryContrast from '@/components/landing/IndustryContrast';
import LossCalculator from '@/components/landing/LossCalculator';
import WorkflowSteps from '@/components/landing/WorkflowSteps';
import FeaturesGrid from '@/components/landing/FeaturesGrid';
import PricingSection from '@/components/landing/PricingSection';
import TestimonialsSection from '@/components/landing/TestimonialsSection';
import FaqSection from '@/components/landing/FaqSection';
import Footer from '@/components/landing/Footer';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-carbon-900 text-carbon-100 flex flex-col selection:bg-amber-500 selection:text-carbon-950 font-sans">
      {/* Top Navbar */}
      <Navbar />

      {/* Main Content Sections */}
      <main className="flex-1">
        {/* 1. Hero Section with Live Interactive Preview */}
        <HeroSection />

        {/* 2. Industry Contrast (Old Way vs TamirOnay Digital Workflow) */}
        <IndustryContrast />

        {/* 3. Interactive Lift Loss & Revenue Calculator */}
        <LossCalculator />

        {/* 4. 3-Step Workshop Operation */}
        <WorkflowSteps />

        {/* 5. Asymmetric Bento Features Grid (Offline PWA, Drawing engine, etc.) */}
        <FeaturesGrid />

        {/* 6. Transparent Pricing Tiers */}
        <PricingSection />

        {/* 7. Real Mechanics Testimonials */}
        <TestimonialsSection />

        {/* 8. Frequently Asked Questions */}
        <FaqSection />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
