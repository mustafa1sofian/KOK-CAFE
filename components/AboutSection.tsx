'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { getSiteSettings } from '@/lib/firestore';

const AboutSection = () => {
  const { t, isRTL } = useLanguage();
  const [isVisible, setIsVisible] = useState(false);
  const [aboutImage, setAboutImage] = useState<string>('https://images.pexels.com/photos/260922/pexels-photo-260922.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop');
  const sectionRef = useRef<HTMLElement>(null);

  // Load about image from site settings
  useEffect(() => {
    const loadAboutImage = async () => {
      try {
        const settings = await getSiteSettings();
        if (settings?.aboutSectionImage) {
          setAboutImage(settings.aboutSectionImage);
        }
      } catch (error) {
        console.error('Error loading about section image:', error);
      }
    };
    
    loadAboutImage();
  }, []);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} id="about" className="py-16 md:py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4">
        <div className={`grid md:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-center ${isRTL ? 'md:grid-flow-col-dense' : ''}`}>
          {/* Text Content */}
          <div className={`${isVisible ? 'animate-slide-up-fast' : 'opacity-0'} ${isRTL ? 'md:col-start-2' : ''}`}>
            <h2 className={`text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-black to-gray-700 bg-clip-text text-transparent mb-6 ${
              isRTL ? 'font-arabic text-right' : 'font-english text-left'
            }`}>
              {t('aboutTitle')}
            </h2>
            
            <p className={`text-gray-700 text-base md:text-lg leading-relaxed mb-8 ${
              isRTL ? 'font-arabic text-right' : 'font-english text-left'
            }`}>
              {t('aboutContent')}
            </p>

            <div className="grid grid-cols-3 gap-4 md:gap-8">
              <div className="text-center p-4 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-yellow-600 to-yellow-700 bg-clip-text text-transparent">7+</div>
                <div className={`text-xs md:text-sm text-gray-600 mt-1 ${isRTL ? 'font-arabic' : 'font-english'}`}>
                  {isRTL ? 'سنوات خبرة' : 'Years Experience'}
                </div>
              </div>
              <div className="text-center p-4 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-yellow-600 to-yellow-700 bg-clip-text text-transparent">50+</div>
                <div className={`text-xs md:text-sm text-gray-600 mt-1 ${isRTL ? 'font-arabic' : 'font-english'}`}>
                  {isRTL ? 'أطباق مميزة' : 'Signature Dishes'}
                </div>
              </div>
              <div className="text-center p-4 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-yellow-600 to-yellow-700 bg-clip-text text-transparent">1000+</div>
                <div className={`text-xs md:text-sm text-gray-600 mt-1 ${isRTL ? 'font-arabic' : 'font-english'}`}>
                  {isRTL ? 'عميل سعيد' : 'Happy Customers'}
                </div>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className={`${isVisible ? 'animate-scale-in' : 'opacity-0'} ${isRTL ? 'md:col-start-1' : ''}`}>
            <div className="relative mt-8 md:mt-0">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl hover:shadow-3xl transition-shadow duration-500 bg-gradient-to-br from-gray-100 to-gray-200">
                <img
                  src={aboutImage}
                  alt="Restaurant Interior"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
              
              {/* Decorative Element */}
              <div className="absolute -top-4 -left-4 w-16 h-16 border-3 border-yellow-500/30 rounded-full animate-pulse hidden md:block" />
              <div className="absolute -bottom-4 -right-4 w-20 h-20 bg-gradient-to-br from-yellow-400/20 to-yellow-600/20 rounded-full blur-xl animate-pulse hidden md:block" />
              <div className="absolute top-1/2 -right-8 w-4 h-4 bg-yellow-500 rounded-full animate-bounce hidden lg:block" style={{ animationDelay: '0.5s' }} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;