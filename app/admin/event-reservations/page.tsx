'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, Calendar, Clock, Users, Phone, Mail, CircleCheck as CheckCircle, Circle as XCircle, Trash2, Eye, RefreshCw, CircleAlert as AlertCircle, Loader as Loader2, UserCheck, UserX } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

// Import Firestore functions
import {
  getEventReservations,
  updateEventReservation,
  deleteEventReservation,
  type EventReservation as FirestoreEventReservation
} from '@/lib/firestore';

interface EventReservation extends FirestoreEventReservation {
  // All properties inherited from FirestoreEventReservation
}

const EventReservationsPage = () => {
  const { language, isRTL } = useLanguage();
  const router = useRouter();
  
  // Loading and error states
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Data state
  const [eventReservations, setEventReservations] = useState<EventReservation[]>([]);

  // Check authentication
  useEffect(() => {
    const isLoggedIn = localStorage.getItem('adminLoggedIn');
    if (isLoggedIn !== 'true') {
      router.push('/admin/login');
    }
  }, [router]);

  // Load event reservations from Firestore
  const loadEventReservations = async () => {
    try {
      setIsLoading(true);
      setError(null);

      const reservationsData = await getEventReservations();
      setEventReservations(reservationsData);
    } catch (err) {
      console.error('Error loading event reservations:', err);
      setError(language === 'ar' ? 'حدث خطأ في تحميل حجوزات الفعاليات' : 'Error loading event reservations');
    } finally {
      setIsLoading(false);
    }
  };

  // Load data on component mount
  useEffect(() => {
    loadEventReservations();
  }, []);

  const handleReservationAction = async (reservationId: string, action: 'confirm' | 'cancel' | 'delete') => {
    try {
      setIsSubmitting(true);
      
      if (action === 'delete') {
        if (confirm(language === 'ar' ? 'هل أنت متأكد من حذف هذا الحجز؟' : 'Are you sure you want to delete this reservation?')) {
          await deleteEventReservation(reservationId);
        }
      } else {
        const updateData: any = { 
          status: action === 'confirm' ? 'confirmed' : 'cancelled' 
        };
        if (action === 'confirm') {
          updateData.confirmedAt = new Date();
        }
        await updateEventReservation(reservationId, updateData);
      }
      
      // Reload reservations
      await loadEventReservations();
    } catch (error) {
      console.error('Error updating event reservation:', error);
      setError(language === 'ar' ? 'حدث خطأ في تحديث الحجز' : 'Error updating reservation');
    } finally {
      setIsSubmitting(false);
    }
  };

  const formatDateTime = (date: Date) => {
    return date.toLocaleDateString(language === 'ar' ? 'ar-SA' : 'en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'bg-green-100 text-green-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-yellow-100 text-yellow-800';
    }
  };

  // Loading state
  if (isLoading) {
    return (
      <div className={`min-h-screen bg-gray-50 ${isRTL ? 'rtl' : 'ltr'} flex items-center justify-center`}>
        <div className="text-center">
          <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4 text-purple-600" />
          <p className={`text-gray-600 ${isRTL ? 'font-arabic' : 'font-english'}`}>
            {language === 'ar' ? 'جاري تحميل حجوزات الفعاليات...' : 'Loading event reservations...'}
          </p>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className={`min-h-screen bg-gray-50 ${isRTL ? 'rtl' : 'ltr'} flex items-center justify-center`}>
        <div className="text-center">
          <AlertCircle className="w-8 h-8 mx-auto mb-4 text-red-600" />
          <p className={`text-red-600 mb-4 ${isRTL ? 'font-arabic' : 'font-english'}`}>
            {error}
          </p>
          <Button onClick={loadEventReservations} variant="outline">
            {language === 'ar' ? 'إعادة المحاولة' : 'Try Again'}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen bg-gray-50 ${isRTL ? 'rtl' : 'ltr'}`}>
      {/* Header */}
      <div className="bg-white shadow-sm border-b px-6 py-4">
        <div className={`flex items-center justify-between ${isRTL ? 'flex-row-reverse' : ''}`}>
          <div className={`flex items-center space-x-4 rtl:space-x-reverse ${isRTL ? 'flex-row-reverse' : ''}`}>
            <Button
              onClick={() => router.push('/admin')}
              variant="ghost"
              size="sm"
              className="text-gray-600 hover:text-gray-800"
            >
              <ArrowLeft className={`w-5 h-5 ${isRTL ? 'rotate-180' : ''}`} />
            </Button>
            <div>
              <h1 className={`text-2xl font-bold text-gray-800 ${isRTL ? 'font-arabic' : 'font-english'}`}>
                {language === 'ar' ? 'حجوزات الفعاليات' : 'Event Reservations'}
              </h1>
              <p className={`text-gray-600 mt-1 ${isRTL ? 'font-arabic' : 'font-english'}`}>
                {language === 'ar' ? 'عرض وإدارة حجوزات الفعاليات' : 'View and manage event reservations'}
              </p>
            </div>
          </div>
          
          <Button
            onClick={loadEventReservations}
            variant="outline"
            disabled={isSubmitting}
          >
            <RefreshCw className={`w-4 h-4 mr-2 rtl:mr-0 rtl:ml-2 ${isSubmitting ? 'animate-spin' : ''}`} />
            {language === 'ar' ? 'تحديث' : 'Refresh'}
          </Button>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <Card>
            <CardContent className="p-4">
              <div className={`flex items-center justify-between ${isRTL ? 'flex-row-reverse' : ''}`}>
                <div className={isRTL ? 'text-right' : 'text-left'}>
                  <p className={`text-sm text-gray-600 ${isRTL ? 'font-arabic' : 'font-english'}`}>
                    {language === 'ar' ? 'إجمالي الحجوزات' : 'Total Reservations'}
                  </p>
                  <p className="text-2xl font-bold text-gray-800">{eventReservations.length}</p>
                </div>
                <Calendar className="w-8 h-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className={`flex items-center justify-between ${isRTL ? 'flex-row-reverse' : ''}`}>
                <div className={isRTL ? 'text-right' : 'text-left'}>
                  <p className={`text-sm text-gray-600 ${isRTL ? 'font-arabic' : 'font-english'}`}>
                    {language === 'ar' ? 'حجوزات جديدة' : 'New Reservations'}
                  </p>
                  <p className="text-2xl font-bold text-yellow-600">
                    {eventReservations.filter(r => r.status === 'new').length}
                  </p>
                </div>
                <Clock className="w-8 h-8 text-yellow-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className={`flex items-center justify-between ${isRTL ? 'flex-row-reverse' : ''}`}>
                <div className={isRTL ? 'text-right' : 'text-left'}>
                  <p className={`text-sm text-gray-600 ${isRTL ? 'font-arabic' : 'font-english'}`}>
                    {language === 'ar' ? 'حجوزات مؤكدة' : 'Confirmed'}
                  </p>
                  <p className="text-2xl font-bold text-green-600">
                    {eventReservations.filter(r => r.status === 'confirmed').length}
                  </p>
                </div>
                <CheckCircle className="w-8 h-8 text-green-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Reservations List */}
        {eventReservations.length === 0 ? (
          <div className="text-center py-16">
            <Calendar className="w-16 h-16 mx-auto mb-4 text-gray-400" />
            <p className={`text-gray-600 text-lg ${isRTL ? 'font-arabic' : 'font-english'}`}>
              {language === 'ar' ? 'لا توجد حجوزات فعاليات' : 'No event reservations found'}
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {eventReservations.map((reservation) => (
              <Card key={reservation.id} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className={`flex items-start justify-between ${isRTL ? 'flex-row-reverse' : ''}`}>
                    <div className={`flex-1 ${isRTL ? 'text-right' : 'text-left'}`}>
                      <div className={`flex items-center space-x-3 rtl:space-x-reverse mb-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
                        <h3 className={`text-lg font-semibold text-gray-800 ${isRTL ? 'font-arabic' : 'font-english'}`}>
                          {reservation.customerName}
                        </h3>
                        <Badge className={`text-xs ${getStatusColor(reservation.status)}`}>
                          {language === 'ar' 
                            ? (reservation.status === 'new' ? 'جديد' : reservation.status === 'confirmed' ? 'مؤكد' : 'ملغي')
                            : (reservation.status === 'new' ? 'New' : reservation.status === 'confirmed' ? 'Confirmed' : 'Cancelled')
                          }
                        </Badge>
                        <Badge className="bg-purple-100 text-purple-800 text-xs">
                          {language === 'ar' ? 'فعالية' : 'Event'}
                        </Badge>
                      </div>
                      
                      <div className={`text-sm text-gray-600 space-y-2 ${isRTL ? 'font-arabic' : 'font-english'}`}>
                        <div className={`flex items-center ${isRTL ? 'flex-row-reverse' : ''}`}>
                          <Calendar className="w-4 h-4 mr-2 rtl:mr-0 rtl:ml-2 text-purple-600" />
                          <span>{reservation.eventTitle}</span>
                        </div>
                        
                        <div className={`flex items-center ${isRTL ? 'flex-row-reverse' : ''}`}>
                          <Users className="w-4 h-4 mr-2 rtl:mr-0 rtl:ml-2 text-purple-600" />
                          <span>
                            {reservation.seats} {language === 'ar' ? 'مقعد' : 'seats'}
                          </span>
                        </div>
                        
                        <div className={`flex items-center ${isRTL ? 'flex-row-reverse' : ''}`}>
                          <Phone className="w-4 h-4 mr-2 rtl:mr-0 rtl:ml-2 text-purple-600" />
                          <span>{reservation.phone}</span>
                        </div>
                        
                        <div className={`flex items-center ${isRTL ? 'flex-row-reverse' : ''}`}>
                          <Mail className="w-4 h-4 mr-2 rtl:mr-0 rtl:ml-2 text-purple-600" />
                          <span>{reservation.email}</span>
                        </div>
                        
                        <div className={`flex items-center ${isRTL ? 'flex-row-reverse' : ''}`}>
                          <Clock className="w-4 h-4 mr-2 rtl:mr-0 rtl:ml-2 text-purple-600" />
                          <span>
                            {language === 'ar' ? 'تم الإنشاء:' : 'Created:'} {formatDateTime(reservation.createdAt)}
                          </span>
                        </div>

                        {reservation.totalPrice && (
                          <div className={`flex items-center ${isRTL ? 'flex-row-reverse' : ''}`}>
                            <span className="font-semibold text-green-600">
                              {language === 'ar' ? 'المبلغ الإجمالي:' : 'Total Amount:'} {reservation.totalPrice * 3.75} ر.س
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                    
                    <div className={`flex items-center space-x-2 rtl:space-x-reverse ${isRTL ? 'flex-row-reverse' : ''}`}>
                      {reservation.status === 'new' && (
                        <>
                          <Button
                            onClick={() => handleReservationAction(reservation.id, 'confirm')}
                            size="sm"
                            className="bg-green-600 hover:bg-green-700 text-white"
                            disabled={isSubmitting}
                          >
                            <UserCheck className="w-4 h-4" />
                          </Button>
                          <Button
                            onClick={() => handleReservationAction(reservation.id, 'cancel')}
                            size="sm"
                            variant="outline"
                            className="text-red-600 border-red-600 hover:bg-red-50"
                            disabled={isSubmitting}
                          >
                            <UserX className="w-4 h-4" />
                          </Button>
                        </>
                      )}
                      
                      <Button
                        onClick={() => handleReservationAction(reservation.id, 'delete')}
                        size="sm"
                        variant="outline"
                        className="text-red-600 border-red-600 hover:bg-red-50"
                        disabled={isSubmitting}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default EventReservationsPage;