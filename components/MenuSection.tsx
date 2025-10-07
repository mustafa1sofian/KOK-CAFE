'use client';

import React, { useEffect, useRef, useState, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useLanguage } from '@/contexts/LanguageContext';
import { getMenuItems, type MenuItem as FirestoreMenuItem } from '@/lib/firestore';
import { Loader2, AlertCircle } from 'lucide-react';

interface MenuItem extends FirestoreMenuItem {
  // All properties inherited from FirestoreMenuItem
}

const MenuSection = () => {
  const { language, t } = useLanguage();
  const [isVisible, setIsVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const isRTL = language === 'ar';
  const sectionRef = useRef<HTMLElement>(null);

  // Load featured menu items from Firestore
  const loadFeaturedItems = async () => {
    try {
      setIsLoading(true);
      setError(null);
      
      // Get only featured and available menu items
      const items = await getMenuItems(undefined, true); // isFeatured = true
      const availableItems = items.filter(item => item.isAvailable);
      
      // Limit to 6 items for homepage display
      setMenuItems(availableItems.slice(0, 6));
    } catch (err) {
      console.error('Error loading featured items:', err);
      setError(language === 'ar' ? 'حدث خطأ في تحميل الأطباق' : 'Error loading dishes');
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
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Load data on component mount
  useEffect(() => {
    loadFeaturedItems();
  }, [language]);

  // Memoize category badge logic for performance
  const getCategoryInfo = useMemo(() => (subcategoryId: string) => {
    // This is a simplified categorization - in a real app you might want to 
    // fetch subcategory info or have a mapping
    return {
      color: 'bg-yellow-600 text-black',
      label: language === 'ar' ? 'مميز' : 'Featured'
    };
  }, [language]);

  return (
    <section ref={sectionRef} id="menu" className="py-16 md:py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 md:mb-16">
          <h2 className={`text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-black mb-4 md:mb-6 ${
            isVisible ? 'animate-slide-up-fast' : 'opacity-0'
          } ${isRTL ? 'font-arabic' : 'font-english'}`}>
            {t('menuTitle')}
          </h2>
          <p className={`text-gray-600 text-base md:text-lg max-w-3xl mx-auto px-4 leading-relaxed ${
            isRTL ? 'font-arabic' : 'font-english'
          }`}>
            {language === 'ar' 
              ? 'تذوق أشهى الأطباق الشامية والبحرية المحضرة بإتقان من طهاة خبراء مع إطلالة بحرية لا تُنسى'
              : 'Taste the finest Levantine and seafood dishes expertly prepared by master chefs with unforgettable sea views'
            }
          </p>
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="flex justify-center items-center py-16">
            <div className="text-center">
              <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4 text-yellow-600" />
              <p className={`text-gray-600 ${isRTL ? 'font-arabic' : 'font-english'}`}>
                {language === 'ar' ? 'جاري تحميل الأطباق المميزة...' : 'Loading featured dishes...'}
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
              <Button onClick={loadFeaturedItems} variant="outline">
                {language === 'ar' ? 'إعادة المحاولة' : 'Try Again'}
              </Button>
            </div>
          </div>
        )}

        {/* Menu Items Grid */}
        {!isLoading && !error && menuItems.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-12">
            {menuItems.map((item, index) => (
              <Card
                key={item.id}
                className={`group overflow-hidden hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 bg-white border-0 shadow-lg ${
                  isVisible ? 'animate-scale-in' : 'opacity-0'
                }`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200">
                  <img
                    src={item.imageUrl || 'https://images.pexels.com/photos/262978/pexels-photo-262978.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop'}
                    alt={language === 'ar' ? item.nameAr : item.nameEn}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute top-3 left-3 rtl:left-auto rtl:right-3 flex gap-2">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold backdrop-blur-sm ${
                      getCategoryInfo(item.subcategoryId).color
                    } shadow-lg`}>
                      {getCategoryInfo(item.subcategoryId).label}
                    </span>
                    {item.isFeatured && (
                      <span className="px-3 py-1 rounded-full text-xs font-semibold bg-gradient-to-r from-red-500 to-red-600 text-white shadow-lg backdrop-blur-sm">
                        {language === 'ar' ? 'مميز' : 'Featured'}
                      </span>
                    )}
                  </div>
                </div>
                
                <CardContent className="p-5 md:p-6">
                  <div className={`flex justify-between items-start mb-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
                    <h3 className={`text-lg md:text-xl font-semibold text-black group-hover:text-yellow-600 transition-colors duration-300 ${
                      isRTL ? 'font-arabic text-right' : 'font-english text-left'
                    }`}>
                      {language === 'ar' ? item.nameAr : item.nameEn}
                    </h3>
                    <span className="text-lg md:text-xl font-bold bg-gradient-to-r from-yellow-600 to-yellow-700 bg-clip-text text-transparent flex-shrink-0">
                      {item.price * 3.75} ر.س
                    </span>
                  </div>
                  
                  <p className={`text-gray-600 text-sm md:text-base leading-relaxed line-clamp-2 ${
                    isRTL ? 'font-arabic text-right' : 'font-english text-left'
                  }`}>
                    {language === 'ar' ? item.descriptionAr : item.descriptionEn}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Empty State */}
        {!isLoading && !error && menuItems.length === 0 && (
          <div className="text-center py-16">
            <p className={`text-gray-600 text-lg ${isRTL ? 'font-arabic' : 'font-english'}`}>
              {language === 'ar' ? 'لا توجد أطباق مميزة حالياً' : 'No featured dishes available at the moment'}
            </p>
          </div>
        )}

        {/* View Full Menu Button */}
        {!isLoading && !error && (
          <div className="text-center">
            <Button
              size="lg"
              onClick={() => window.location.href = '/menu'}
              className={`bg-gradient-to-r from-black to-gray-800 hover:from-gray-800 hover:to-black text-white px-8 py-4 text-lg transition-all duration-300 transform hover:scale-105 shadow-xl hover:shadow-2xl rounded-full border border-gray-700 ${
                isVisible ? 'animate-fade-in' : 'opacity-0'
              }`}
            >
              {t('viewFullMenu')}
            </Button>
          </div>
        )}
      </div>
    </section>
  );
};

export default MenuSection;