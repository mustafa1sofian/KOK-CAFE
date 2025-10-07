'use client';

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Utensils, Coffee, Loader2, AlertCircle } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

// Import Firestore functions
import {
  getCategories,
  getSubcategories,
  getMenuItems,
  type Category as FirestoreCategory,
  type Subcategory as FirestoreSubcategory,
  type MenuItem as FirestoreMenuItem
} from '@/lib/firestore';

interface MenuItem extends FirestoreMenuItem {
  // All properties inherited from FirestoreMenuItem
}

interface Subcategory extends FirestoreSubcategory {
  items: MenuItem[];
}

interface Category extends FirestoreCategory {
  subcategories: Subcategory[];
}

const MenuPage = () => {
  const { language, isRTL } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<string>('');
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Load data from Firestore
  const loadData = async () => {
    try {
      setIsLoading(true);
      setError(null);

      // Get categories
      const categoriesData = await getCategories();
      
      // Get all subcategories and menu items
      const subcategoriesData = await getSubcategories();
      const menuItemsData = await getMenuItems();

      // Organize data into nested structure
      const organizedCategories: Category[] = categoriesData.map(category => {
        const categorySubcategories = subcategoriesData
          .filter(sub => sub.categoryId === category.id)
          .map(subcategory => {
            const subcategoryItems = menuItemsData
              .filter(item => item.subcategoryId === subcategory.id && item.isAvailable);
            return {
              ...subcategory,
              items: subcategoryItems
            };
          });

        return {
          ...category,
          subcategories: categorySubcategories
        };
      });

      setCategories(organizedCategories);
      
      // Set first category as active if none selected
      if (organizedCategories.length > 0 && !activeCategory) {
        setActiveCategory(organizedCategories[0].id);
      }
    } catch (err) {
      console.error('Error loading data:', err);
      setError(language === 'ar' ? 'حدث خطأ في تحميل البيانات' : 'Error loading data');
    } finally {
      setIsLoading(false);
    }
  };

  // Load data on component mount
  useEffect(() => {
    loadData();
  }, []);

  // Update active category when categories change
  useEffect(() => {
    if (categories.length > 0 && !activeCategory) {
      setActiveCategory(categories[0].id);
    }
  }, [categories, activeCategory]);

  const activeCategories = categories.find(cat => cat.id === activeCategory);

  // Loading state
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="pt-20 flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4 text-yellow-600" />
            <p className={`text-gray-600 ${isRTL ? 'font-arabic' : 'font-english'}`}>
              {language === 'ar' ? 'جاري تحميل القائمة...' : 'Loading menu...'}
            </p>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="pt-20 flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <AlertCircle className="w-8 h-8 mx-auto mb-4 text-red-600" />
            <p className={`text-red-600 mb-4 ${isRTL ? 'font-arabic' : 'font-english'}`}>
              {error}
            </p>
            <Button onClick={loadData} variant="outline">
              {language === 'ar' ? 'إعادة المحاولة' : 'Try Again'}
            </Button>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  // Empty state
  if (categories.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="pt-20 flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <Utensils className="w-12 h-12 mx-auto mb-4 text-gray-400" />
            <p className={`text-gray-600 ${isRTL ? 'font-arabic' : 'font-english'}`}>
              {language === 'ar' ? 'لا توجد عناصر في القائمة حالياً' : 'No menu items available at the moment'}
            </p>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="pt-20">
        {/* Hero Section */}
        <section className="py-16 luxury-gradient">
          <div className="container mx-auto px-4 text-center">
            <h1 className={`text-4xl md:text-5xl font-bold text-white mb-4 ${
              isRTL ? 'font-arabic' : 'font-english'
            }`}>
              {language === 'ar' ? 'قائمة الطعام' : 'Our Menu'}
            </h1>
            <p className={`text-gray-300 text-lg max-w-2xl mx-auto ${
              isRTL ? 'font-arabic' : 'font-english'
            }`}>
              {language === 'ar' 
                ? 'اكتشف مجموعة رائعة من الأطباق المميزة والمشروبات الفاخرة'
                : 'Discover our exquisite collection of signature dishes and premium beverages'
              }
            </p>
          </div>
        </section>

        {/* Menu Content */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            {/* Category Tabs */}
            <div className="flex flex-wrap justify-center gap-4 mb-12">
              {categories.map((category) => (
                <Button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  variant={activeCategory === category.id ? "default" : "outline"}
                  className={`${
                    activeCategory === category.id 
                      ? 'bg-yellow-600 hover:bg-yellow-700 text-black' 
                      : 'bg-transparent border-gray-300 text-gray-700 hover:bg-gray-100'
                  } ${isRTL ? 'font-arabic' : 'font-english'}`}
                >
                  {category.icon === 'utensils' ? <Utensils className="w-4 h-4 mr-2 rtl:mr-0 rtl:ml-2" /> : <Coffee className="w-4 h-4 mr-2 rtl:mr-0 rtl:ml-2" />}
                  {language === 'ar' ? category.nameAr : category.nameEn}
                </Button>
              ))}
            </div>

            {/* Subcategories */}
            {activeCategories && (
              <div className="space-y-12">
                {activeCategories.subcategories.map((subcategory) => (
                  <div key={subcategory.id}>
                    {/* Subcategory Header */}
                    <div className={`flex items-center justify-between mb-8 ${isRTL ? 'flex-row-reverse' : ''}`}>
                      <h2 className={`text-2xl md:text-3xl font-bold text-black ${
                        isRTL ? 'font-arabic text-right' : 'font-english text-left'
                      }`}>
                        {language === 'ar' ? subcategory.nameAr : subcategory.nameEn}
                      </h2>
                    </div>

                    {/* Menu Items Grid */}
                    {subcategory.items.length > 0 ? (
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {subcategory.items.map((item) => (
                          <Card key={item.id} className="group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                            <div className="relative">
                              {/* Item Image */}
                              <div className="aspect-[4/3] bg-gray-200 flex items-center justify-center overflow-hidden rounded-t-lg">
                                {item.imageUrl ? (
                                  <img 
                                    src={item.imageUrl} 
                                    alt={language === 'ar' ? item.nameAr : item.nameEn}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                  />
                                ) : (
                                  <Utensils className="w-12 h-12 text-gray-400" />
                                )}
                              </div>
                              
                              {/* Featured Badge */}
                              {item.isFeatured && (
                                <div className="absolute top-3 left-3 rtl:left-auto rtl:right-3">
                                  <span className="bg-yellow-600 text-black px-2 py-1 rounded-full text-xs font-semibold">
                                    {language === 'ar' ? 'مميز' : 'Featured'}
                                  </span>
                                </div>
                              )}
                            </div>
                            
                            <CardContent className="p-6">
                              <div className={`flex justify-between items-start mb-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
                                <h3 className={`text-lg font-semibold text-black ${
                                  isRTL ? 'font-arabic text-right' : 'font-english text-left'
                                }`}>
                                  {language === 'ar' ? item.nameAr : item.nameEn}
                                </h3>
                                <span className="text-lg font-bold text-yellow-600">
                                  {item.price * 3.75} ر.س
                                </span>
                              </div>
                              
                              {(item.descriptionEn || item.descriptionAr) && (
                                <p className={`text-gray-600 text-sm leading-relaxed ${
                                  isRTL ? 'font-arabic text-right' : 'font-english text-left'
                                }`}>
                                  {language === 'ar' ? item.descriptionAr : item.descriptionEn}
                                </p>
                              )}
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-8">
                        <Utensils className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                        <p className={`text-gray-600 ${isRTL ? 'font-arabic' : 'font-english'}`}>
                          {language === 'ar' ? 'لا توجد عناصر في هذه الفئة حالياً' : 'No items available in this category'}
                        </p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}

            {/* Empty active category */}
            {activeCategories && activeCategories.subcategories.length === 0 && (
              <div className="text-center py-16">
                <Utensils className="w-16 h-16 mx-auto mb-4 text-gray-400" />
                <p className={`text-gray-600 text-lg ${isRTL ? 'font-arabic' : 'font-english'}`}>
                  {language === 'ar' ? 'لا توجد فئات فرعية في هذه الفئة حالياً' : 'No subcategories available in this category'}
                </p>
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default MenuPage;