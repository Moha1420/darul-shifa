'use client';

import Link from 'next/link';
import { useEffect } from 'react';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { useLangStore } from '@/lib/lang';
import {
  ShieldCheck, Clock, Globe, Video, ArrowRight,
  HeartPulse, Stethoscope, Brain, FileText, Activity, Users,
} from 'lucide-react';

const featureIcons = [ShieldCheck, Clock, Globe, Video, FileText, HeartPulse, Brain, Activity, Users];

export default function HomePage() {
  const { t, dir } = useLangStore();

  useEffect(() => {
    document.documentElement.dir = dir;
  }, [dir]);

  const stats = [
    { value: '15,000+', label: t.stats.patients },
    { value: '500+',    label: t.stats.doctors },
    { value: '80+',     label: t.stats.specialties },
    { value: '4.9★',   label: t.stats.rating },
  ];

  const featuresFlat = Object.values(t.features.list);

  return (
    <div className="min-h-screen" dir={dir}>
      <Navbar />

      {/* HERO */}
      <section className="relative min-h-[100svh] flex items-center overflow-hidden arabesque-bg">
        <div className="absolute inset-0 bg-gradient-to-br from-teal-950 via-teal-900 to-slate-900" />
        <div className="absolute top-1/4 right-0 w-96 h-96 rounded-full bg-teal-600/10 blur-3xl" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20">
          <div className="max-w-3xl">
            <p className="font-ethiopic text-gold-400 text-xl mb-1 opacity-90">{t.hero.amharicTagline}</p>
            <p className="font-arabic text-teal-400 text-2xl mb-4 opacity-90" dir="rtl">{t.hero.arabicTagline}</p>
            <h1 className="font-display text-5xl md:text-7xl font-bold text-white leading-tight">
              {t.hero.title}
            </h1>
            <p className="mt-6 text-lg text-teal-100/80 leading-relaxed max-w-2xl">{t.hero.subtitle}</p>
            <div className="flex flex-wrap gap-4 mt-10">
              <Link href="/doctors" className="btn-primary text-base py-3.5 px-8 bg-white text-teal-900 hover:bg-teal-50">
                {t.hero.findDoctor} <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/how-it-works" className="btn-secondary text-base py-3.5 px-8 border-white/30 text-white hover:bg-white/10">
                {t.hero.howItWorks}
              </Link>
            </div>
            <div className="flex flex-wrap gap-6 mt-12">
              {[t.hero.badges.hipaa, t.hero.badges.encrypted, t.hero.badges.licensed].map((b) => (
                <div key={b} className="flex items-center gap-2 text-teal-300 text-sm">
                  <ShieldCheck className="w-4 h-4" /><span>{b}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="bg-white dark:bg-slate-800 border-y border-slate-100 dark:border-slate-700">
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map(({ value, label }) => (
              <div key={label}>
                <div className="font-display text-4xl md:text-5xl font-bold text-teal-700 dark:text-teal-400">{value}</div>
                <div className="text-slate-500 mt-1 text-sm">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="py-24 bg-cream-50 dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="text-teal-700 font-medium mb-3 uppercase tracking-wider text-sm">{t.features.eyebrow}</p>
            <h2 className="section-title">{t.features.title}</h2>
            <p className="mt-4 text-slate-500 leading-relaxed">{t.features.subtitle}</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuresFlat.map((feature, i) => {
              const Icon = featureIcons[i] ?? ShieldCheck;
              return (
                <div key={feature.title} className="card p-6 group">
                  <div className="w-12 h-12 rounded-2xl bg-teal-100 dark:bg-teal-900/40 flex items-center justify-center mb-4 group-hover:bg-teal-700 transition-colors">
                    <Icon className="w-5 h-5 text-teal-700 dark:text-teal-400 group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-slate-800 dark:text-slate-100 mb-2">{feature.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{feature.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-24 bg-teal-950 relative overflow-hidden">
        <div className="absolute inset-0 arabesque-bg opacity-30" />
        <div className="relative max-w-7xl mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="text-gold-400 font-medium mb-3 uppercase tracking-wider text-sm">{t.howItWorks.eyebrow}</p>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-white">{t.howItWorks.title}</h2>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            {t.howItWorks.steps.map((step, i) => (
              <div key={step.title} className="text-center">
                <div className="inline-flex w-16 h-16 rounded-2xl bg-teal-800 border border-teal-700 items-center justify-center mb-4">
                  <span className="font-display text-xl font-bold text-gold-400">{String(i+1).padStart(2,'0')}</span>
                </div>
                <h3 className="font-display text-xl font-semibold text-white mb-2">{step.title}</h3>
                <p className="text-teal-300/70 text-sm leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-14">
            <Link href="/register" className="btn-primary bg-gold-600 hover:bg-gold-700 text-white text-base py-3.5 px-10">
              {t.nav.getStarted} <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* SPECIALTIES */}
      <section className="py-24 bg-cream-50 dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-end justify-between mb-12 flex-wrap gap-4">
            <div>
              <p className="text-teal-700 font-medium mb-2 uppercase tracking-wider text-sm">{t.specialties.eyebrow}</p>
              <h2 className="section-title">{t.specialties.title}</h2>
            </div>
            <Link href="/specialties" className="btn-secondary text-sm">View All</Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {t.specialties.list.map((spec) => (
              <Link key={spec} href={`/doctors?specialty=${encodeURIComponent(spec)}`} className="card p-5 flex items-center gap-3 group hover:border-teal-300">
                <div className="w-10 h-10 rounded-xl bg-teal-50 dark:bg-teal-900/30 flex items-center justify-center flex-shrink-0 group-hover:bg-teal-100 transition-colors">
                  <Stethoscope className="w-4 h-4 text-teal-700 dark:text-teal-400" />
                </div>
                <span className="text-sm font-medium text-slate-700 dark:text-slate-300">{spec}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* LANGUAGE CALLOUT */}
      <section className="py-20 bg-white dark:bg-slate-800 border-y border-slate-100 dark:border-slate-700">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <Globe className="w-12 h-12 text-teal-600 mx-auto mb-6" />
          <h2 className="font-display text-4xl font-bold text-slate-800 dark:text-slate-100 mb-8">Your language. Your comfort.</h2>
          <div className="flex flex-wrap justify-center gap-6">
            <div className="card p-6 min-w-[180px]">
              <p className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-1">English</p>
              <p className="text-sm text-slate-500">Full platform support</p>
            </div>
            <div className="card p-6 min-w-[180px]" dir="rtl">
              <p className="font-arabic text-2xl font-bold text-slate-800 dark:text-slate-100 mb-1">العربية</p>
              <p className="text-sm text-slate-500">دعم كامل للمنصة</p>
            </div>
            <div className="card p-6 min-w-[180px]">
              <p className="font-ethiopic text-2xl font-bold text-slate-800 dark:text-slate-100 mb-1">አማርኛ</p>
              <p className="text-sm text-slate-500">ሙሉ የመድረክ ድጋፍ</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-teal-700 to-teal-900">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">
            {t.nav.bookNow}
          </h2>
          <p className="text-teal-200 text-lg mb-8 max-w-2xl mx-auto">{t.hero.subtitle}</p>
          <Link href="/register" className="btn-primary bg-white text-teal-900 hover:bg-teal-50 text-base py-4 px-10">
            {t.nav.getStarted} <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
