'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useMyAppointments } from '@/hooks';
import { AppointmentCard } from '@/components/appointments/appointment-card';
import { Calendar, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

const tabs = [
  { label: 'Upcoming', statuses: ['pending', 'confirmed', 'in_progress'] },
  { label: 'Completed', statuses: ['completed'] },
  { label: 'Cancelled', statuses: ['cancelled', 'no_show'] },
] as const;

export default function AppointmentsPage() {
  const [tab, setTab] = useState(0);
  const { data: all, isLoading } = useMyAppointments();

  const filtered = all?.filter((a) => (tabs[tab].statuses as readonly string[]).includes(a.status)) ?? [];

  return (
    <div className="p-6 md:p-10 max-w-4xl">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display text-3xl font-bold text-slate-800 dark:text-slate-100">Appointments</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">Manage all your consultations in one place.</p>
        </div>
        <Link href="/doctors" className="btn-primary text-sm py-2.5 px-5">
          + Book New
        </Link>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl mb-6 w-fit">
        {tabs.map(({ label }, i) => (
          <button
            key={label}
            onClick={() => setTab(i)}
            className={cn(
              'px-5 py-2 rounded-lg text-sm font-medium transition-all',
              tab === i
                ? 'bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-100 shadow-sm'
                : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300',
            )}
          >
            {label}
            {all && (
              <span className="ml-2 text-xs opacity-60">
                ({all.filter((a) => (tabs[i].statuses as readonly string[]).includes(a.status)).length})
              </span>
            )}
          </button>
        ))}
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center py-32">
          <Loader2 className="w-8 h-8 text-teal-600 animate-spin" />
        </div>
      ) : filtered.length === 0 ? (
        <div className="card p-14 text-center">
          <Calendar className="w-12 h-12 text-slate-200 dark:text-slate-700 mx-auto mb-4" />
          <p className="font-medium text-slate-500 dark:text-slate-400">
            No {tabs[tab].label.toLowerCase()} appointments
          </p>
          {tab === 0 && (
            <Link href="/doctors" className="btn-primary text-sm py-2 px-5 mt-4 inline-flex">
              Book a Consultation
            </Link>
          )}
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((apt) => (
            <AppointmentCard key={apt.id} apt={apt} />
          ))}
        </div>
      )}
    </div>
  );
}
