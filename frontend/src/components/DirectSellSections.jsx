import React from 'react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './ui/accordion';
import { Input } from './ui/input';
import { Separator } from './ui/separator';
import { Check, X, Trophy, Star, Clock } from 'lucide-react';
import { mockData } from '../mockData';

// What You Get Section
export const WhatYouGetSection = () => (
  <section className="py-12 bg-black">
    <div className="container mx-auto px-4">
      <h2 className="text-xl md:text-2xl font-bold text-center mb-8">
        ОСЬ ЩО ВИ ОТРИМАЄТЕ ПІД ЧАС МОГО 7-ДЕННОГО МАРАФОНУ:
      </h2>
      
      <div className="space-y-6">
        {mockData.whatYouGet.map((item, index) => (
          <Card key={index} className="bg-gray-900/50 border-gray-700">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <img 
                  src={item.icon} 
                  alt=""
                  className="w-12 h-12 rounded-lg bg-blue-600/20 p-2"
                />
                <div>
                  <h3 className="font-semibold text-white mb-2">
                    {item.title}
                  </h3>
                  <p className="text-gray-300 text-sm">
                    {item.description}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  </section>
);

// Program Structure Section
export const ProgramSection = () => (
  <section className="py-12 bg-gray-900">
    <div className="container mx-auto px-4">
      <h2 className="text-xl md:text-2xl font-bold text-center mb-8">
        ПРОГРАМА МАРАФОНУ
      </h2>
      
      <div className="space-y-4">
        {mockData.program.map((item, index) => (
          <Card key={index} className="bg-black/50 border-gray-700">
            <CardContent className="p-4">
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                  {index + 1}
                </div>
                <p className="text-gray-300 text-sm">
                  {item}
                </p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  </section>
);

// Bonuses Section
export const BonusesSection = () => (
  <section className="py-12 bg-black">
    <div className="container mx-auto px-4">
      <h2 className="text-xl md:text-2xl font-bold text-center mb-8">
        ОСЬ, ЯКІ БОНУСИ ТИ ОТРИМАЄШ:
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {mockData.bonuses.map((bonus, index) => (
          <Card key={index} className="bg-gray-900/50 border-gray-700">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <img 
                  src={bonus.icon} 
                  alt=""
                  className="w-10 h-10 rounded-lg bg-yellow-600/20 p-2"
                />
                <p className="text-white text-sm font-medium">
                  {bonus.title}
                </p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  </section>
);

// Comparison Section
export const ComparisonSection = () => (
  <section className="py-12 bg-gray-900">
    <div className="container mx-auto px-4">
      <h2 className="text-xl md:text-2xl font-bold text-center mb-8">
        ЧИМ МІЙ МАРАФОН ВІДРІЗНЯЄТЬСЯ ВІД ІНШИХ?
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* My Marathon */}
        <Card className="bg-green-900/20 border-green-600/30">
          <CardContent className="p-6">
            <h3 className="text-lg font-bold text-center mb-6 text-green-400">
              Мій марафон
            </h3>
            
            <div className="space-y-4">
              {[
                "Системна та структурована інформація",
                "Актуальні та дієві моделі, які я щодня використовую у своїй роботі", 
                "Реальні кейси мої та моїх учнів, які легко перевірити",
                "Багато прикладів, які допоможуть швидко розпочати",
                "Сильна методологія побудована на більше ніж двох роках успішного навчання"
              ].map((item, index) => (
                <div key={index} className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0" />
                  <p className="text-gray-300 text-sm">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Other Courses */}
        <Card className="bg-red-900/20 border-red-600/30">
          <CardContent className="p-6">
            <h3 className="text-lg font-bold text-center mb-6 text-red-400">
              Курси від торгашів курсами
            </h3>
            
            <div className="space-y-4">
              {[
                "не знають, як працює інфобізнез",
                "дають заїзджені схеми та теорію, яка не працює",
                "без практичних та корисних бонусів", 
                "не мають успішного досвіду роботи зі студентами",
                "не мають кейсів, які можна перевірити"
              ].map((item, index) => (
                <div key={index} className="flex items-start gap-3">
                  <X className="w-5 h-5 text-red-400 mt-0.5 flex-shrink-0" />
                  <p className="text-gray-300 text-sm">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  </section>
);

// Success Stories Section
export const SuccessStoriesSection = () => (
  <section className="py-12 bg-black">
    <div className="container mx-auto px-4">
      <h2 className="text-xl md:text-2xl font-bold text-center mb-8">
        МОДЕЛЬ ПРОДАЖІВ В ЛОБ ДОПОМОГЛА МЕНІ ТА БАГАТЬОМ ЛЮДЯМ ДОСЯГТИ ВИДАТНИХ РЕЗУЛЬТАТІВ:
      </h2>
      
      <div className="space-y-6">
        {mockData.successStories.map((story, index) => (
          <Card key={index} className="bg-gradient-to-r from-purple-900/20 to-blue-900/20 border-purple-600/30">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-purple-600/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <Trophy className="w-6 h-6 text-purple-400" />
                </div>
                <div>
                  <p className="text-white font-semibold mb-2">
                    {story.achievement}
                  </p>
                  <p className="text-gray-300 text-sm">
                    {story.detail}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  </section>
);

// Testimonials Section with Carousel
export const TestimonialsSection = ({ currentIndex, setCurrentIndex, testimonials }) => (
  <section className="py-12 bg-gray-900">
    <div className="container mx-auto px-4">
      <h2 className="text-xl md:text-2xl font-bold text-center mb-8">
        А ОСЬ ЩО КАЖУТЬ МОЇ СТУДЕНТИ:
      </h2>
      
      <div className="relative max-w-md mx-auto">
        <div className="flex justify-center mb-4">
          <img 
            src={testimonials[currentIndex]}
            alt={`Testimonial ${currentIndex + 1}`}
            className="w-full max-w-sm h-64 object-cover rounded-lg"
          />
        </div>
        
        <div className="flex justify-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setCurrentIndex(prev => prev > 0 ? prev - 1 : testimonials.length - 1)}
            className="w-10 h-10 rounded-full bg-gray-800 border-gray-600 text-white hover:bg-gray-700"
          >
            ←
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setCurrentIndex(prev => (prev + 1) % testimonials.length)}
            className="w-10 h-10 rounded-full bg-gray-800 border-gray-600 text-white hover:bg-gray-700"
          >
            →
          </Button>
        </div>
      </div>
    </div>
  </section>
);

// FAQ Section
export const FAQSection = () => (
  <section className="py-12 bg-black">
    <div className="container mx-auto px-4">
      <h2 className="text-xl md:text-2xl font-bold text-center mb-8">
        Запитання/Відповіді
      </h2>
      
      <Accordion type="single" collapsible className="max-w-3xl mx-auto">
        {mockData.faq.map((item, index) => (
          <AccordionItem key={index} value={`item-${index}`} className="border-gray-700">
            <AccordionTrigger className="text-left text-white hover:text-blue-400">
              <div className="flex items-start gap-3">
                <span className="bg-blue-600 text-white text-sm px-2 py-1 rounded flex-shrink-0 mt-0.5">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span>{item.question}</span>
              </div>
            </AccordionTrigger>
            <AccordionContent className="text-gray-300 pl-12">
              {item.answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  </section>
);

// Final CTA Section
export const FinalCTASection = ({ timeLeft, onSubmit }) => (
  <section className="py-12 bg-gradient-to-br from-gray-900 via-black to-gray-800">
    <div className="container mx-auto px-4">
      <div className="text-center mb-8">
        <h2 className="text-xl md:text-2xl font-bold mb-4">
          ПРИЄДНУЙТЕСЬ ДО МАРАФОНУ ВЖЕ ЗАРАЗ
        </h2>
        <p className="text-gray-300 mb-6">
          ЗА СПЕЦІАЛЬНОЮ, ОБМЕЖЕНОЮ У ЧАСІ ПРОПОЗИЦІЄЮ
        </p>
        
        <div className="flex items-center justify-center gap-4 mb-6">
          <span className="text-3xl md:text-4xl font-bold text-white">
            570 грн
          </span>
          <span className="text-lg text-gray-400 line-through">
            7190 грн
          </span>
        </div>

        <p className="text-sm text-gray-400 mb-6">
          СТАРТ 26 серпня
        </p>

        {/* Countdown Timer */}
        <div className="mb-8">
          <p className="text-sm text-gray-300 mb-4">
            ДО ЗАКІНЧЕННЯ АКЦІЇ ЗАЛИШИЛОСЬ:
          </p>
          
          <div className="flex justify-center gap-4">
            <div className="bg-gray-800 rounded-lg p-3 min-w-[60px]">
              <div className="text-2xl font-bold text-white">
                {String(timeLeft.hours).padStart(2, '0')}
              </div>
              <div className="text-xs text-gray-400">годин</div>
            </div>
            <div className="bg-gray-800 rounded-lg p-3 min-w-[60px]">
              <div className="text-2xl font-bold text-white">
                {String(timeLeft.minutes).padStart(2, '0')}
              </div>
              <div className="text-xs text-gray-400">хвилин</div>
            </div>
            <div className="bg-gray-800 rounded-lg p-3 min-w-[60px]">
              <div className="text-2xl font-bold text-white">
                {String(timeLeft.seconds).padStart(2, '0')}
              </div>
              <div className="text-xs text-gray-400">секунд</div>
            </div>
          </div>
        </div>
      </div>

      {/* Registration Form */}
      <Card className="max-w-md mx-auto bg-gray-800/50 backdrop-blur-sm border-gray-700">
        <CardContent className="p-6">
          <form onSubmit={onSubmit} className="space-y-4">
            <div>
              <h3 className="font-semibold text-center mb-4 text-white">
                Заповніть форму та отримайте 7-ми денний марафон
              </h3>
              <p className="text-center text-sm text-gray-300 mb-6">
                ДАТА СТАРТУ курсу 26 серпня<br />
                570 грн замість <span className="line-through">7190 грн</span>
              </p>
            </div>
            
            <Input 
              placeholder="Ваше ім'я" 
              className="bg-gray-700 border-gray-600 text-white placeholder:text-gray-400"
            />
            <Input 
              type="email" 
              placeholder="Email" 
              className="bg-gray-700 border-gray-600 text-white placeholder:text-gray-400"
            />
            <Input 
              type="tel" 
              placeholder="Телефон" 
              className="bg-gray-700 border-gray-600 text-white placeholder:text-gray-400"
            />
            
            <Button 
              type="submit" 
              className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-semibold py-3"
            >
              Отримати доступ
              <Badge className="ml-2 bg-black text-white">
                -89%
              </Badge>
            </Button>
            
            <p className="text-xs text-gray-400 text-center">
              P.S. Ви нічим не ризикуєте! Гарантія повернення коштів - 14 днів, якщо курс вам не підійде
            </p>
            
            <Separator className="bg-gray-600" />
            
            <div className="flex items-center gap-2 justify-center">
              <Clock className="w-4 h-4 text-gray-400" />
              <p className="text-xs text-gray-400 text-center">
                Всі дані конфіденційні і потрібні тільки для зв'язку з менеджером
              </p>
            </div>
            
            <p className="text-xs text-gray-400 text-center">
              Натискаючи "Отримати доступ" ви погоджуєтесь з 
              <button type="button" className="text-blue-400 underline ml-1">
                політикою оферти
              </button>
            </p>
          </form>
        </CardContent>
      </Card>
    </div>
  </section>
);