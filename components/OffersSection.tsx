'use client';

import React, { useEffect, useRef, useState, useMemo } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Calendar, Loader2, AlertCircle, Gift } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { getOffers, type Offer as FirestoreOffer } from '@/lib/firestore';

interface Offer extends FirestoreOffer {
  // All properties inherited from FirestoreOffer
}

const OffersSection = () => {
  const { t, isRTL, language } = useLanguage();
  const [isVisible, setIsVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [offers, setOffers] = useState<Offer[]>([]);
  const sectionRef = useRef<HTMLElement>(null);

  // Load active offers from Firestore
  const loadOffers = async () => {
    try {
      setIsLoading(true);
      setError(null);
      
      // Get only active offers
      const offersData = await getOffers(true); // isActive = true
      
      // Filter offers that are still valid
      const validOffers = offersData.filter(offer => {
        const today = new Date();
        const validUntil = new Date(offer.validUntil);
        return validUntil >= today;
      });
      
      // Limit to 4 offers for homepage display
      setOffers(validOffers.slice(0, 4));
    } catch (err) {
      console.error('Error loading offers:', err);
      setError(language === 'ar' ? 'حدث خطأ في تحميل العروض' : 'Error loading offers');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Load data on component mount
  useEffect(() => {
    loadOffers();
  }, [language]);

  // Memoize date formatting for performance
  const formatDate = useMemo(() => (date: Date) => {
    return date.toLocaleDateString(language === 'ar' ? 'ar-SA' : 'en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  }, [language]);

  return (
    <section ref={sectionRef} id="offers" className="py-16 md:py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 md:mb-16">
          <h2 className={`text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-black to-gray-700 bg-clip-text text-transparent mb-4 md:mb-6 ${
            isVisible ? 'animate-slide-up-fast' : 'opacity-0'
          } ${isRTL ? 'font-arabic' : 'font-english'}`}>
            {t('offersTitle')}
          </h2>
          <p className={`text-gray-600 text-base md:text-lg max-w-2xl mx-auto px-4 leading-relaxed ${
            isRTL ? 'font-arabic' : 'font-english'
          }`}>
            {language === 'ar' 
              ? 'اكتشف عروضنا الخاصة والحصرية المصممة لتمنحك تجربة طعام استثنائية'
              : 'Discover our special and exclusive offers designed to give you an exceptional dining experience'
            }
          </p>
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="flex justify-center items-center py-16">
            <div className="text-center">
              <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4 text-green-600" />
              <p className={`text-gray-600 ${isRTL ? 'font-arabic' : 'font-english'}`}>
                {language === 'ar' ? 'جاري تحميل العروض...' : 'Loading offers...'}
              </p>
            </div>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="flex justify-center items-center py-16">
            <div className="text-center">
              <AlertCircle className="w-8 h-8 mx-auto mb-4 text-red-600" />
              <p className={`text-red-600 mb-4 ${isRTL ? 'font-arabic' : 'font-english'}`}>
                {error}
              </p>
              <Button onClick={loadOffers} variant="outline">
                {language === 'ar' ? 'إعادة المحاولة' : 'Try Again'}
              </Button>
            </div>
          </div>
        )}

        {/* Desktop Grid */}
        {!isLoading && !error && offers.length > 0 && (
          <div className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {offers.map((offer, index) => (
              <Card
                key={offer.id}
                className={`group overflow-hidden hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 bg-white border-0 shadow-lg ${
                  isVisible ? 'animate-scale-in' : 'opacity-0'
                }`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200">
                  <img
                    src={offer.imageUrl || 'https://images.pexels.com/photos/1633578/pexels-photo-1633578.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop'}
                    alt={language === 'ar' ? offer.titleAr : offer.titleEn}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute top-4 left-4 rtl:left-auto rtl:right-4">
                    {(offer.badgeEn || offer.badgeAr) && (
                      <span className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-black px-3 py-1 rounded-full text-xs font-semibold shadow-lg backdrop-blur-sm">
                        {language === 'ar' ? offer.badgeAr : offer.badgeEn}
                      </span>
                    )}
                  </div>
                </div>
                
                <CardContent className="p-4 md:p-6">
                  <h3 className={`text-base md:text-lg font-semibold text-black mb-2 group-hover:text-yellow-600 transition-colors duration-300 ${
                    isRTL ? 'font-arabic text-right' : 'font-english text-left'
                  }`}>
                    {language === 'ar' ? offer.titleAr : offer.titleEn}
                  </h3>
                  
                  <p className={`text-gray-600 text-sm leading-relaxed mb-4 line-clamp-2 ${
                    isRTL ? 'font-arabic text-right' : 'font-english text-left'
                  }`}>
                    {language === 'ar' ? offer.descriptionAr : offer.descriptionEn}
                  </p>

                  <div className={`flex justify-between items-center text-xs md:text-sm text-gray-500 mb-3 ${
                    isRTL ? 'flex-row-reverse' : ''
                  }`}>
                    <div className={`flex items-center ${isRTL ? 'flex-row-reverse' : ''}`}>
                      <Calendar className="w-3 h-3 md:w-4 md:h-4 mr-1 rtl:mr-0 rtl:ml-1 text-yellow-600" />
                      <span>{isRTL ? 'حتى' : 'Until'} {formatDate(offer.validUntil)}</span>
                    </div>
                  </div>

                  <div className={`flex justify-between items-center ${isRTL ? 'flex-row-reverse' : ''}`}>
                    <span className="text-xl md:text-2xl font-bold bg-gradient-to-r from-yellow-600 to-yellow-700 bg-clip-text text-transparent">
                      ${offer.price}
                    </span>
                    <span className={`text-xs md:text-sm text-gray-500 ${isRTL ? 'font-arabic' : 'font-english'}`}>
                      {isRTL ? 'للشخص الواحد' : 'per person'}
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Mobile Horizontal Scroll */}
        {!isLoading && !error && offers.length > 0 && (
          <div className="sm:hidden">
            <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide px-2" style={{ scrollBehavior: 'smooth' }}>
              {offers.map((offer, index) => (
                <Card
                  key={offer.id}
                  className={`flex-none w-72 group overflow-hidden hover:shadow-xl transition-all duration-500 bg-white border-0 shadow-lg ${
                    isVisible ? 'animate-scale-in' : 'opacity-0'
                  }`}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200">
                    <img
                      src={offer.imageUrl || 'https://images.pexels.com/photos/1633578/pexels-photo-1633578.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop'}
                      alt={language === 'ar' ? offer.titleAr : offer.titleEn}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      loading="lazy"
                    />
                    <div className="absolute top-4 left-4 rtl:left-auto rtl:right-4">
                      {(offer.badgeEn || offer.badgeAr) && (
                        <span className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-black px-3 py-1 rounded-full text-xs font-semibold shadow-lg">
                          {offer.price * 3.75} ر.س
                        </span>
                      )}
                    </div>
                  </div>
                  
                  <CardContent className="p-4">
                    <h3 className={`text-base font-semibold text-black mb-2 ${
                      isRTL ? 'font-arabic text-right' : 'font-english text-left'
                    }`}>
                      {language === 'ar' ? offer.titleAr : offer.titleEn}
                    </h3>
                    
                    <p className={`text-gray-600 text-sm mb-3 leading-relaxed line-clamp-2 ${
                      isRTL ? 'font-arabic text-right' : 'font-english text-left'
                    }`}>
                      {language === 'ar' ? offer.descriptionAr : offer.descriptionEn}
                    </p>

                    <div className={`flex justify-between items-center text-xs text-gray-500 mb-3 ${
                      isRTL ? 'flex-row-reverse' : ''
                    }`}>
                      <div className={`flex items-center ${isRTL ? 'flex-row-reverse' : ''}`}>
                        <Calendar className="w-3 h-3 mr-1 rtl:mr-0 rtl:ml-1 text-yellow-600" />
                        <span>{isRTL ? 'حتى' : 'Until'} {formatDate(offer.validUntil)}</span>
                      </div>
                    </div>

                    <div className={`flex justify-between items-center ${isRTL ? 'flex-row-reverse' : ''}`}>
                      <span className="text-lg font-bold bg-gradient-to-r from-yellow-600 to-yellow-700 bg-clip-text text-transparent">
                        {offer.price * 3.75} ر.س
                      </span>
                      <span className={`text-xs text-gray-500 ${isRTL ? 'font-arabic' : 'font-english'}`}>
                        {isRTL ? 'للشخص الواحد' : 'per person'}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Empty State */}
        {!isLoading && !error && offers.length === 0 && (
          <div className="text-center py-16">
            <Gift className="w-16 h-16 mx-auto mb-4 text-gray-400" />
            <p className={`text-gray-600 text-lg ${isRTL ? 'font-arabic' : 'font-english'}`}>
              {language === 'ar' ? 'لا توجد عروض متاحة حالياً' : 'No offers available at the moment'}
            </p>
          </div>
        )}
      </div>

    </section>
  );
};

export default OffersSection;