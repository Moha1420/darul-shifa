'use client';

import { Video, Phone, MessageCircle, Calendar, Clock } from 'lucide-react';
import { cn, formatDate, formatTime, statusColor, getInitials } from '@/lib/utils';
import { useCancelAppointment } from '@/hooks';
import { toast } from 'sonner';
import type { Appointment } from '@/types';

const typeIcons = { video: Video, audio: Phone, chat: MessageCircle };

export function AppointmentCard({ apt }: { apt: Appointment }) {
  const cancel = useCancelAppointment();
  const Icon = typeIcons[apt.type];
  const doctor = apt.doctor;

  const handleCancel = () => {
    cancel.mutate(apt.id, {
      onSuccess: () => toast.success('Appointment cancelled'),
      onError: () => toast.error('Could not cancel — please try again'),
    });
  };

  return (
    <div className="card p-5">
      <div className="flex items-start gap-4">
        {/* Doctor avatar */}
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-teal-500 to-teal-700 flex items-center justify-center text-white font-semibold flex-shrink-0">
          {getInitials(doctor.user.firstName, doctor.user.lastName)}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 flex-wrap">
            <div>
              <h4 className="font-semibold text-slate-800 dark:text-slate-100">
                Dr. {doctor.user.firstName} {doctor.user.lastName}
              </h4>
              <p className="text-sm text-teal-700 dark:text-teal-400">{doctor.specialty}</p>
            </div>
            <span className={cn('badge text-xs', statusColor(apt.status))}>
              {apt.status.replace('_', ' ')}
            </span>
          </div>

          <div className="flex flex-wrap gap-4 mt-3 text-sm text-slate-500 dark:text-slate-400">
            <span className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4" />
              {formatDate(apt.scheduledAt, { month: 'short', day: 'numeric', year: 'numeric' })}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-4 h-4" />
              {formatTime(apt.scheduledAt)}
            </span>
            <span className="flex items-center gap-1.5">
              <Icon className="w-4 h-4" />
              {apt.type} · {apt.durationMinutes} min
            </span>
          </div>

          {apt.chiefComplaint && (
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 line-clamp-1">
              <span className="font-medium">Reason:</span> {apt.chiefComplaint}
            </p>
          )}
        </div>
      </div>

      {/* Actions */}
      {(apt.status === 'confirmed' || apt.status === 'pending') && (
        <div className="flex gap-2 mt-4 pt-4 border-t border-slate-100 dark:border-slate-700">
          {apt.meetingUrl && apt.status === 'confirmed' && (
            <a href={apt.meetingUrl} target="_blank" rel="noreferrer" className="btn-primary text-sm py-2 px-4 flex-1 justify-center">
              Join Session
            </a>
          )}
          <button
            onClick={handleCancel}
            disabled={cancel.isPending}
            className="btn-secondary text-sm py-2 px-4 text-red-600 border-red-200 hover:bg-red-50 dark:text-red-400 dark:border-red-900 dark:hover:bg-red-950"
          >
            Cancel
          </button>
        </div>
      )}
    </div>
  );
}
