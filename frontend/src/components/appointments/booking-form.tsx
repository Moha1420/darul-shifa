'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { z } from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { Calendar, Clock, Video, Phone, MessageCircle, ChevronLeft, ChevronRight } from 'lucide-react';
import { format, addDays, isBefore, startOfDay } from 'date-fns';
import { useDoctorAvailability, useBookAppointment } from '@/hooks';
import { formatTime, cn } from '@/lib/utils';
import type { Doctor } from '@/types';

const schema = z.object({
  type: z.enum(['video', 'audio', 'chat']),
  chiefComplaint: z.string().min(10, 'Please describe your concern (min 10 chars)'),
});

type FormData = z.infer<typeof schema>;

const consultTypes = [
  { value: 'video', label: 'Video Call', icon: Video },
  { value: 'audio', label: 'Audio Call', icon: Phone },
  { value: 'chat', label: 'Chat', icon: MessageCircle },
] as const;

export function BookingForm({ doctor }: { doctor: Doctor }) {
  const router = useRouter();
  const [selectedDate, setSelectedDate] = useState<Date>(addDays(new Date(), 1));
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [weekOffset, setWeekOffset] = useState(0);
  const bookApt = useBookAppointment();

  const dateStr = format(selectedDate, 'yyyy-MM-dd');
  const { data: avail, isLoading } = useDoctorAvailability(doctor.id, dateStr);

  const { register, handleSubmit, watch, setValue, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { type: 'video' },
  });

  // Build 7-day calendar strip
  const weekDays = Array.from({ length: 7 }, (_, i) => addDays(startOfDay(new Date()), weekOffset * 7 + i + 1));

  const onSubmit = async (data: FormData) => {
    if (!selectedSlot) { toast.error('Please select a time slot'); return; }
    bookApt.mutate(
      { doctorId: doctor.id, scheduledAt: selectedSlot, ...data },
      {
        onSuccess: (apt) => {
          toast.success('Appointment booked successfully!');
          router.push(`/dashboard/appointments/${apt.id}`);
        },
        onError: () => toast.error('Booking failed. Please try again.'),
      },
    );
  };

  const selectedType = watch('type');

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
      {/* Consultation type */}
      <div>
        <h3 className="font-semibold text-slate-800 dark:text-slate-100 mb-3">Consultation Type</h3>
        <div className="grid grid-cols-3 gap-3">
          {consultTypes.map(({ value, label, icon: Icon }) => (
            <button
              key={value}
              type="button"
              onClick={() => setValue('type', value)}
              className={cn(
                'flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all',
                selectedType === value
                  ? 'border-teal-600 bg-teal-50 dark:bg-teal-950 text-teal-700 dark:text-teal-400'
                  : 'border-slate-200 dark:border-slate-700 text-slate-500 hover:border-teal-300',
              )}
            >
              <Icon className="w-5 h-5" />
              <span className="text-xs font-medium">{label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Date picker */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-semibold text-slate-800 dark:text-slate-100">Select Date</h3>
          <div className="flex gap-1">
            <button
              type="button"
              onClick={() => setWeekOffset((w) => Math.max(0, w - 1))}
              disabled={weekOffset === 0}
              className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-30"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setWeekOffset((w) => w + 1)}
              className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
        <div className="grid grid-cols-7 gap-1">
          {weekDays.map((day) => {
            const isSelected = format(day, 'yyyy-MM-dd') === format(selectedDate, 'yyyy-MM-dd');
            return (
              <button
                key={day.toISOString()}
                type="button"
                onClick={() => { setSelectedDate(day); setSelectedSlot(null); }}
                className={cn(
                  'flex flex-col items-center p-2 rounded-xl text-xs transition-all',
                  isSelected
                    ? 'bg-teal-700 text-white shadow-sm'
                    : 'hover:bg-teal-50 dark:hover:bg-teal-950 text-slate-600 dark:text-slate-400',
                )}
              >
                <span className="text-[10px] uppercase font-medium opacity-70">{format(day, 'EEE')}</span>
                <span className="text-base font-semibold mt-0.5">{format(day, 'd')}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Time slots */}
      <div>
        <h3 className="font-semibold text-slate-800 dark:text-slate-100 mb-3 flex items-center gap-2">
          <Clock className="w-4 h-4 text-teal-600" />
          Available Times — {format(selectedDate, 'MMMM d')}
        </h3>
        {isLoading ? (
          <div className="grid grid-cols-4 gap-2">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="h-10 rounded-lg bg-slate-100 dark:bg-slate-800 animate-pulse" />
            ))}
          </div>
        ) : avail?.slots?.length ? (
          <div className="grid grid-cols-4 gap-2">
            {avail.slots.map((slot) => (
              <button
                key={slot}
                type="button"
                onClick={() => setSelectedSlot(slot)}
                className={cn(
                  'py-2.5 rounded-lg text-sm font-medium transition-all',
                  selectedSlot === slot
                    ? 'bg-teal-700 text-white shadow-sm'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-teal-100 dark:hover:bg-teal-900',
                )}
              >
                {formatTime(slot)}
              </button>
            ))}
          </div>
        ) : (
          <p className="text-sm text-slate-500 dark:text-slate-400 text-center py-6 bg-slate-50 dark:bg-slate-800/50 rounded-xl">
            No available slots for this date.
          </p>
        )}
      </div>

      {/* Chief complaint */}
      <div>
        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
          Reason for Visit
        </label>
        <textarea
          {...register('chiefComplaint')}
          rows={3}
          placeholder="Briefly describe your symptoms or concerns..."
          className={cn('input resize-none', errors.chiefComplaint && 'border-red-400 focus:ring-red-400')}
        />
        {errors.chiefComplaint && (
          <p className="mt-1 text-xs text-red-500">{errors.chiefComplaint.message}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={bookApt.isPending || !selectedSlot}
        className="btn-primary w-full justify-center text-base py-3.5"
      >
        {bookApt.isPending ? 'Booking...' : 'Confirm Appointment'}
      </button>
    </form>
  );
}
