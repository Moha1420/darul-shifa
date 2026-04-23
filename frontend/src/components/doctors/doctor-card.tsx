'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Star, Clock, Globe, Video, MessageCircle, Phone } from 'lucide-react';
import { cn, formatCurrency, getInitials } from '@/lib/utils';
import type { Doctor } from '@/types';

interface DoctorCardProps {
  doctor: Doctor;
  className?: string;
}

export function DoctorCard({ doctor, className }: DoctorCardProps) {
  const { user, specialty, rating, totalReviews, yearsOfExperience, consultationFee,
    languages, sessionDurationMinutes, profileImageUrl } = doctor;

  return (
    <div className={cn('card p-6 group', className)}>
      <div className="flex gap-4">
        {/* Avatar */}
        <div className="flex-shrink-0">
          {profileImageUrl ? (
            <Image
              src={profileImageUrl}
              alt={`Dr. ${user.firstName} ${user.lastName}`}
              width={72}
              height={72}
              className="w-18 h-18 rounded-2xl object-cover"
            />
          ) : (
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-teal-500 to-teal-700 flex items-center justify-center text-white font-display text-xl font-semibold shadow-sm">
              {getInitials(user.firstName, user.lastName)}
            </div>
          )}
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <h3 className="font-display text-lg font-semibold text-slate-800 dark:text-slate-100 truncate">
            Dr. {user.firstName} {user.lastName}
          </h3>
          <p className="text-teal-700 dark:text-teal-400 text-sm font-medium mt-0.5">{specialty}</p>

          <div className="flex items-center gap-3 mt-2 text-xs text-slate-500 dark:text-slate-400">
            <span className="flex items-center gap-1">
              <Star className="w-3.5 h-3.5 text-gold-500 fill-gold-500" />
              {rating.toFixed(1)} ({totalReviews})
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {yearsOfExperience}y exp
            </span>
            <span className="flex items-center gap-1">
              <Globe className="w-3.5 h-3.5" />
              {languages?.slice(0, 2).join(', ')}
            </span>
          </div>
        </div>
      </div>

      {/* Consultation types */}
      <div className="flex gap-2 mt-4">
        {(['video', 'audio', 'chat'] as const).map((type) => {
          const icons = { video: Video, audio: Phone, chat: MessageCircle };
          const Icon = icons[type];
          return (
            <span key={type} className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-700 text-xs text-slate-600 dark:text-slate-300">
              <Icon className="w-3 h-3" />
              {type.charAt(0).toUpperCase() + type.slice(1)}
            </span>
          );
        })}
        <span className="ml-auto text-xs text-slate-500 dark:text-slate-400 flex items-center">
          {sessionDurationMinutes} min
        </span>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between mt-4 pt-4 border-t border-slate-100 dark:border-slate-700">
        <div>
          <span className="text-2xl font-display font-semibold text-slate-800 dark:text-slate-100">
            {formatCurrency(consultationFee)}
          </span>
          <span className="text-xs text-slate-400 ml-1">/ session</span>
        </div>
        <Link
          href={`/doctors/${doctor.id}`}
          className="btn-primary text-sm py-2 px-4"
        >
          Book Now
        </Link>
      </div>
    </div>
  );
}
