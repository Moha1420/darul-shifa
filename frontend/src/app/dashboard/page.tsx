'use client';

import Link from 'next/link';
import { useAuthStore } from '@/store/auth.store';
import { useMyAppointments } from '@/hooks';
import { AppointmentCard } from '@/components/appointments/appointment-card';
import { Calendar, Search, Clock, CheckCircle, Loader2, ArrowRight } from 'lucide-react';

export default function DashboardPage() {
  const { user } = useAuthStore();
  const { data: appointments, isLoading } = useMyAppointments();

  const upcoming = appointments?.filter((a) =>
    ['pending', 'confirmed'].includes(a.status),
  ) ?? [];

  const past = appointments?.filter((a) =>
    ['completed', 'cancelled'].includes(a.status),
  ) ?? [];

  const statsCards = [
    { icon: Calendar,     label: 'Upcoming',   value: upcoming.length, color: 'text-blue-600 bg-blue-100 dark:bg-blue-900/30' },
    { icon: CheckCircle,  label: 'Completed',  value: past.filter(a => a.status === 'completed').length, color: 'text-green-600 bg-green-100 dark:bg-green-900/30' },
    { icon: Clock,        label: 'Total',      value: appointments?.length ?? 0, color: 'text-teal-600 bg-teal-100 dark:bg-teal-900/30' },
  ];

  return (
    <div className="p-6 md:p-10 max-w-5xl">
      {/* Header */}
      <div className="mb-8">
        <h1 className="font-display text-3xl font-bold text-slate-800 dark:text-slate-100">
          Welcome back, {user?.firstName} 👋
        </h1>
        <p className="text-slate-500 dark:text-slate-400 mt-1">Here&apos;s your health overview.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        {statsCards.map(({ icon: Icon, label, value, color }) => (
          <div key={label} className="card p-5">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${color}`}>
              <Icon className="w-5 h-5" />
            </div>
            <div className="font-display text-3xl font-bold text-slate-800 dark:text-slate-100">{value}</div>
            <div className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">{label}</div>
          </div>
        ))}
      </div>

      {/* Quick actions */}
      <div className="grid md:grid-cols-2 gap-4 mb-10">
        <Link href="/doctors" className="card p-6 flex items-center gap-4 group hover:border-teal-300 dark:hover:border-teal-700">
          <div className="w-12 h-12 rounded-2xl bg-teal-100 dark:bg-teal-900/30 flex items-center justify-center group-hover:bg-teal-700 transition-colors">
            <Search className="w-5 h-5 text-teal-700 dark:text-teal-400 group-hover:text-white transition-colors" />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-slate-800 dark:text-slate-100">Find a Doctor</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">Browse 500+ verified specialists</p>
          </div>
          <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-teal-700 group-hover:translate-x-1 transition-all" />
        </Link>

        <Link href="/dashboard/appointments" className="card p-6 flex items-center gap-4 group hover:border-teal-300 dark:hover:border-teal-700">
          <div className="w-12 h-12 rounded-2xl bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center group-hover:bg-blue-700 transition-colors">
            <Calendar className="w-5 h-5 text-blue-700 dark:text-blue-400 group-hover:text-white transition-colors" />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-slate-800 dark:text-slate-100">My Appointments</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">View all upcoming & past sessions</p>
          </div>
          <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-blue-700 group-hover:translate-x-1 transition-all" />
        </Link>
      </div>

      {/* Upcoming appointments */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display text-xl font-semibold text-slate-800 dark:text-slate-100">Upcoming Appointments</h2>
          <Link href="/dashboard/appointments" className="text-sm text-teal-700 dark:text-teal-400 hover:underline">View all</Link>
        </div>

        {isLoading ? (
          <div className="flex items-center justify-center py-16">
            <Loader2 className="w-8 h-8 text-teal-600 animate-spin" />
          </div>
        ) : upcoming.length === 0 ? (
          <div className="card p-10 text-center">
            <Calendar className="w-10 h-10 text-slate-300 mx-auto mb-3" />
            <p className="text-slate-500 dark:text-slate-400 font-medium">No upcoming appointments</p>
            <Link href="/doctors" className="btn-primary text-sm py-2 px-5 mt-4 inline-flex">
              Book a Consultation
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {upcoming.slice(0, 3).map((apt) => (
              <AppointmentCard key={apt.id} apt={apt} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

