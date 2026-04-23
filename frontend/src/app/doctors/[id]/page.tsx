'use client';

import { useParams } from 'next/navigation';
import Image from 'next/image';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { BookingForm } from '@/components/appointments/booking-form';
import { useDoctor } from '@/hooks';
import { useAuthStore } from '@/store/auth.store';
import {
  Star, Clock, Globe, Award, CheckCircle2,
  Video, Phone, MessageCircle, Loader2, ArrowLeft,
} from 'lucide-react';
import Link from 'next/link';
import { formatCurrency, getInitials } from '@/lib/utils';

export default function DoctorProfilePage() {
  const { id } = useParams<{ id: string }>();
  const { data: doctor, isLoading } = useDoctor(id);
  const { isAuthenticated } = useAuthStore();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-cream-50 dark:bg-slate-900">
        <Loader2 className="w-10 h-10 text-teal-600 animate-spin" />
      </div>
    );
  }

  if (!doctor) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 bg-cream-50 dark:bg-slate-900">
        <p className="text-slate-600 dark:text-slate-400 text-lg">Doctor not found.</p>
        <Link href="/doctors" className="btn-secondary">← Back to Doctors</Link>
      </div>
    );
  }

  const { user } = doctor;

  return (
    <div className="min-h-screen bg-cream-50 dark:bg-slate-900">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20">
        <Link href="/doctors" className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-teal-700 dark:hover:text-teal-400 mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4" /> Back to Doctors
        </Link>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left: Profile info */}
          <div className="lg:col-span-2 space-y-6">
            {/* Header card */}
            <div className="card p-8">
              <div className="flex flex-col sm:flex-row gap-6">
                <div className="w-28 h-28 rounded-3xl bg-gradient-to-br from-teal-500 to-teal-800 flex items-center justify-center text-white font-display text-4xl font-bold flex-shrink-0 shadow-lg">
                  {getInitials(user.firstName, user.lastName)}
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between flex-wrap gap-2">
                    <div>
                      <h1 className="font-display text-3xl font-bold text-slate-800 dark:text-slate-100">
                        Dr. {user.firstName} {user.lastName}
                      </h1>
                      <p className="text-teal-700 dark:text-teal-400 font-medium mt-1 text-lg">{doctor.specialty}</p>
                      {doctor.subSpecialty && (
                        <p className="text-slate-500 text-sm mt-0.5">{doctor.subSpecialty}</p>
                      )}
                    </div>
                    <span className="badge bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400">
                      <CheckCircle2 className="w-3 h-3 mr-1" /> Verified
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-5 mt-4 text-sm text-slate-600 dark:text-slate-400">
                    <span className="flex items-center gap-1.5">
                      <Star className="w-4 h-4 text-gold-500 fill-gold-500" />
                      {Number(doctor.rating).toFixed(1)} ({doctor.totalReviews} reviews)
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Award className="w-4 h-4 text-teal-600" />
                      {doctor.yearsOfExperience} years experience
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Clock className="w-4 h-4 text-teal-600" />
                      {doctor.sessionDurationMinutes} min sessions
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Globe className="w-4 h-4 text-teal-600" />
                      {doctor.languages?.join(', ')}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Bio */}
            {doctor.bio && (
              <div className="card p-6">
                <h2 className="font-display text-xl font-semibold text-slate-800 dark:text-slate-100 mb-3">About</h2>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{doctor.bio}</p>
              </div>
            )}

            {/* Consultation types */}
            <div className="card p-6">
              <h2 className="font-display text-xl font-semibold text-slate-800 dark:text-slate-100 mb-4">Consultation Options</h2>
              <div className="grid grid-cols-3 gap-4">
                {[
                  { icon: Video, label: 'Video Call', desc: 'Face-to-face consultations' },
                  { icon: Phone, label: 'Audio Call', desc: 'Voice-only sessions' },
                  { icon: MessageCircle, label: 'Chat', desc: 'Text-based consultation' },
                ].map(({ icon: Icon, label, desc }) => (
                  <div key={label} className="p-4 rounded-xl bg-teal-50 dark:bg-teal-900/20 text-center">
                    <Icon className="w-6 h-6 text-teal-700 dark:text-teal-400 mx-auto mb-2" />
                    <div className="font-medium text-slate-800 dark:text-slate-200 text-sm">{label}</div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{desc}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Booking */}
          <div>
            <div className="card p-6 sticky top-24">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <span className="font-display text-3xl font-bold text-slate-800 dark:text-slate-100">
                    {formatCurrency(doctor.consultationFee)}
                  </span>
                  <span className="text-slate-400 text-sm ml-1">/ session</span>
                </div>
              </div>

              {isAuthenticated ? (
                <BookingForm doctor={doctor} />
              ) : (
                <div className="text-center py-6">
                  <p className="text-slate-600 dark:text-slate-400 mb-4">
                    Please sign in to book a consultation.
                  </p>
                  <Link href={`/login?redirect=/doctors/${doctor.id}`} className="btn-primary w-full justify-center">
                    Sign In to Book
                  </Link>
                  <Link href="/register" className="btn-secondary w-full justify-center mt-3">
                    Create Account
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
