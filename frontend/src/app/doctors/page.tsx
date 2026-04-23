'use client';

import { useState } from 'react';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { DoctorCard } from '@/components/doctors/doctor-card';
import { useDoctors, useSpecialties } from '@/hooks';
import { Search, Filter, ChevronLeft, ChevronRight, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function DoctorsPage() {
  const [specialty, setSpecialty] = useState('');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);

  const { data, isLoading } = useDoctors({ specialty: specialty || undefined, page, limit: 9 });
  const { data: specialties } = useSpecialties();

  return (
    <div className="min-h-screen bg-cream-50 dark:bg-slate-900">
      <Navbar />

      {/* Header */}
      <div className="bg-teal-950 pt-24 pb-12 arabesque-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-white mb-3">Find a Doctor</h1>
          <p className="text-teal-300/80">Browse our network of verified, board-certified physicians.</p>

          {/* Search bar */}
          <div className="mt-8 max-w-xl relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder="Search by name or specialty..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-teal-300/50 focus:outline-none focus:ring-2 focus:ring-teal-400 backdrop-blur-sm"
            />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex gap-8">
          {/* Sidebar filters */}
          <aside className="hidden lg:block w-56 flex-shrink-0">
            <div className="card p-5 sticky top-24">
              <h3 className="font-semibold text-slate-800 dark:text-slate-100 mb-4 flex items-center gap-2">
                <Filter className="w-4 h-4" /> Specialty
              </h3>
              <div className="space-y-1">
                <button
                  onClick={() => { setSpecialty(''); setPage(1); }}
                  className={cn(
                    'w-full text-left px-3 py-2 rounded-lg text-sm transition-colors',
                    !specialty
                      ? 'bg-teal-50 text-teal-700 dark:bg-teal-950 dark:text-teal-400 font-medium'
                      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800',
                  )}
                >
                  All Specialties
                </button>
                {specialties?.map((s) => (
                  <button
                    key={s}
                    onClick={() => { setSpecialty(s); setPage(1); }}
                    className={cn(
                      'w-full text-left px-3 py-2 rounded-lg text-sm transition-colors',
                      specialty === s
                        ? 'bg-teal-50 text-teal-700 dark:bg-teal-950 dark:text-teal-400 font-medium'
                        : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800',
                    )}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          </aside>

          {/* Doctor grid */}
          <div className="flex-1">
            {/* Mobile specialty pills */}
            <div className="flex gap-2 overflow-x-auto pb-2 mb-6 lg:hidden scrollbar-none">
              <button onClick={() => setSpecialty('')} className={cn('badge whitespace-nowrap px-3 py-1.5', !specialty ? 'bg-teal-100 text-teal-800' : 'bg-slate-100 text-slate-600')}>All</button>
              {specialties?.map((s) => (
                <button key={s} onClick={() => setSpecialty(s)} className={cn('badge whitespace-nowrap px-3 py-1.5', specialty === s ? 'bg-teal-100 text-teal-800' : 'bg-slate-100 text-slate-600')}>{s}</button>
              ))}
            </div>

            {isLoading ? (
              <div className="flex items-center justify-center py-32">
                <Loader2 className="w-8 h-8 text-teal-600 animate-spin" />
              </div>
            ) : data?.data?.length === 0 ? (
              <div className="text-center py-32 text-slate-500">
                <p className="text-lg font-medium">No doctors found</p>
                <p className="text-sm mt-1">Try adjusting your filters.</p>
              </div>
            ) : (
              <>
                <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">
                  Showing {data?.data?.length ?? 0} of {data?.meta?.total ?? 0} doctors
                  {specialty && <> in <strong>{specialty}</strong></>}
                </p>

                <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">
                  {data?.data?.map((doc) => (
                    <DoctorCard key={doc.id} doctor={doc} />
                  ))}
                </div>

                {/* Pagination */}
                {data && data.meta.pages > 1 && (
                  <div className="flex items-center justify-center gap-2 mt-10">
                    <button
                      onClick={() => setPage((p) => Math.max(1, p - 1))}
                      disabled={page === 1}
                      className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-30"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    {Array.from({ length: data.meta.pages }, (_, i) => i + 1).map((p) => (
                      <button
                        key={p}
                        onClick={() => setPage(p)}
                        className={cn(
                          'w-9 h-9 rounded-lg text-sm font-medium transition-colors',
                          p === page
                            ? 'bg-teal-700 text-white'
                            : 'hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400',
                        )}
                      >
                        {p}
                      </button>
                    ))}
                    <button
                      onClick={() => setPage((p) => Math.min(data.meta.pages, p + 1))}
                      disabled={page === data.meta.pages}
                      className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-30"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
