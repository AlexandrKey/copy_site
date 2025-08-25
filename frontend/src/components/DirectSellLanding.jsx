import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './ui/accordion';
import { Input } from './ui/input';
import { Separator } from './ui/separator';
import { Gift, Check, X, Clock, Users, Video, BookOpen, Trophy } from 'lucide-react';
import { mockData } from '../mockData';
import {
  WhatYouGetSection,
  ProgramSection,
  BonusesSection,
  ComparisonSection,
  SuccessStoriesSection,
  TestimonialsSection,
  FAQSection,
  FinalCTASection
} from './DirectSellSections';

const DirectSellLanding = () => {
  const [timeLeft, setTimeLeft] = useState({
    hours: 2,
    minutes: 59,
    seconds: 58
  });

  const [currentCaseIndex, setCCurrentCaseIndex] = useState(0);
  const [currentTestimonialIndex, setCurrentTestimonialIndex] = useState(0);

  // Countdown timer effect
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        }
        return prev;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Auto-rotate carousels
  useEffect(() => {
    const caseTimer = setInterval(() => {
      setCCurrentCaseIndex(prev => (prev + 1) % mockData.caseStudies.length);
    }, 3000);

    const testimonialTimer = setInterval(() => {
      setCurrentTestimonialIndex(prev => (prev + 1) % mockData.testimonials.length);
    }, 3500);

    return () => {
      clearInterval(caseTimer);
      clearInterval(testimonialTimer);
    };
  }, []);

  const handleRegistration = (e) => {
    e.preventDefault();
    // Mock registration handling
    alert('Дякуємо за реєстрацію! (Це тестова версія)');
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero Section */}
      <div className="relative min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800">
        <div className="container mx-auto px-4 py-8">
          {/* Header */}
          <div className="text-center mb-6">
            <div className="inline-flex items-center gap-2 bg-gray-800/50 backdrop-blur-sm px-4 py-2 rounded-full mb-4">
              <div className="w-3 h-3 bg-white rounded-full animate-pulse"></div>
              <span className="text-sm">{mockData.hero.title}</span>
            </div>
            
            <div className="flex justify-between items-center mb-6">
              <div className="bg-gray-700/50 px-3 py-2 rounded-lg">
                <div className="text-xs text-gray-300">{mockData.hero.startDate}</div>
              </div>
              <div className="bg-red-600/80 px-3 py-2 rounded-lg">
                <div className="text-xs font-semibold">Залишилось</div>
                <div className="text-sm font-bold">{mockData.hero.spotsLeft}</div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="relative">
            <h1 className="text-2xl md:text-3xl font-bold text-center mb-4 leading-tight">
              {mockData.hero.mainHeading}
            </h1>

            <div className="bg-gradient-to-r from-blue-600/20 to-purple-600/20 backdrop-blur-sm px-4 py-2 rounded-lg text-center mb-6">
              <p className="text-sm font-medium">{mockData.hero.strategy}</p>
            </div>

            <p className="text-center text-gray-300 mb-4 px-2">
              {mockData.hero.description}
            </p>

            <p className="text-center text-sm text-gray-400 mb-8">
              {mockData.hero.subtitle2}
            </p>

            {/* Author Image */}
            <div className="flex justify-center mb-8">
              <div className="relative">
                <img 
                  src={mockData.hero.authorImage} 
                  alt="Ян Воскресенський"
                  className="w-32 h-32 md:w-40 md:h-40 rounded-full object-cover border-4 border-gray-700"
                />
              </div>
            </div>

            {/* Pricing */}
            <div className="text-center mb-8">
              <div className="flex items-center justify-center gap-4 mb-4">
                <span className="text-3xl md:text-4xl font-bold text-white">
                  {mockData.hero.price}
                </span>
                <span className="text-lg text-gray-400 line-through">
                  {mockData.hero.oldPrice}
                </span>
              </div>
              
              <Button 
                onClick={handleRegistration}
                className="w-full max-w-xs bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-semibold py-3 rounded-full relative mb-4"
              >
                {mockData.hero.ctaText}
                <Badge className="absolute -top-2 -right-2 bg-black text-white border-2 border-white">
                  {mockData.hero.discount}
                </Badge>
              </Button>
            </div>

            {/* Bonus Section */}
            <Card className="bg-gray-800/50 backdrop-blur-sm border-gray-700 mb-8">
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <Gift className="w-6 h-6 text-yellow-400 mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-sm mb-1">
                      {mockData.hero.bonusText}
                    </p>
                    <p className="text-sm text-gray-300">
                      {mockData.hero.bonusDescription}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* About Section */}
      <section className="py-12 bg-gray-900">
        <div className="container mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold text-center mb-8 text-gray-200">
            {mockData.about.title}
          </h2>
          
          <div className="space-y-6 text-center max-w-4xl mx-auto">
            <p className="text-gray-300 leading-relaxed">
              {mockData.about.description}
            </p>
            
            <p className="text-white font-semibold">
              {mockData.about.achievement}
            </p>
            
            <p className="text-gray-300">
              {mockData.about.results}
            </p>
            
            <p className="text-gray-300">
              {mockData.about.examples}
            </p>
          </div>

          {/* Case Studies Carousel */}
          <div className="mt-12">
            <div className="relative max-w-md mx-auto">
              <div className="flex justify-center mb-4">
                <img 
                  src={mockData.caseStudies[currentCaseIndex]}
                  alt={`Case study ${currentCaseIndex + 1}`}
                  className="w-full max-w-sm h-64 object-cover rounded-lg"
                />
              </div>
              
              <div className="flex justify-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCCurrentCaseIndex(prev => prev > 0 ? prev - 1 : mockData.caseStudies.length - 1)}
                  className="w-10 h-10 rounded-full bg-gray-800 border-gray-600 text-white hover:bg-gray-700"
                >
                  ←
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCCurrentCaseIndex(prev => (prev + 1) % mockData.caseStudies.length)}
                  className="w-10 h-10 rounded-full bg-gray-800 border-gray-600 text-white hover:bg-gray-700"
                >
                  →
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Target Audience Section */}
      <section className="py-12 bg-black">
        <div className="container mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold text-center mb-8">
            ДЛЯ КОГО Я СТВОРИВ ЦЕЙ КУРС
          </h2>
          
          <div className="space-y-8">
            {mockData.targetAudience.map((audience, index) => (
              <Card key={index} className="bg-gray-900/50 border-gray-700">
                <CardContent className="p-6">
                  <div className="mb-4">
                    <img 
                      src={audience.image} 
                      alt={audience.title}
                      className="w-full h-48 object-cover rounded-lg mb-4"
                    />
                  </div>
                  <h3 className="text-lg font-semibold mb-3 text-white">
                    {audience.title}
                  </h3>
                  <p className="text-gray-300 text-sm leading-relaxed">
                    {audience.description}
                  </p>
                  <Button 
                    className="w-full mt-4 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
                  >
                    Приєднатись
                    <Badge className="ml-2 bg-black text-white">
                      -89%
                    </Badge>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Secret Method Section */}
      <section className="py-12 bg-gray-900">
        <div className="container mx-auto px-4">
          <h2 className="text-xl md:text-2xl font-bold text-center mb-6">
            СЕКРЕТНИЙ МЕТОД ЗАРОБІТКУ ВІД $5000 З ОДНОГО ДЕШЕВОГО КУРСУ
          </h2>
          
          <p className="text-center text-gray-300 mb-8 max-w-3xl mx-auto">
            На цьому марафоні я відкрию вам метод, як заробляти ВІД $5000 на місяць, 
            перетворивши ваш простий курс у джерело стабільного доходу. І це буде корисно 
            навіть тим у кого ще немає власного курсу, оскільки я розкажу, як його створити.
          </p>

          <div className="space-y-4 max-w-2xl mx-auto">
            {['СПОЙЛЕР 1', 'СПОЙЛЕР 2', 'СПОЙЛЕР 3'].map((spoiler, index) => (
              <Card key={index} className="bg-blue-600/20 border-blue-500/30">
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <Badge className="bg-blue-600 text-white px-3 py-1">
                      {spoiler}
                    </Badge>
                  </div>
                  <p className="text-gray-300 text-sm mt-3">
                    {index === 0 && "Ви можете дублювати усю систему на нові продукти різної тематики і продавати їх паралельно."}
                    {index === 1 && "Ви можете допродавати наступні продукти по лінійці продуктів автоматично."}
                    {index === 2 && "Ви можете знаходити експертів та просувати їх продукти і забирати собі 70-90% від прибутку."}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-8">
            <Button 
              className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 px-8 py-3"
            >
              Приєднатись
              <Badge className="ml-2 bg-black text-white">
                -89%
              </Badge>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default DirectSellLanding;