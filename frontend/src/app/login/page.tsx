'use client';

import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { toast } from 'sonner';
import { Stethoscope, Mail, Lock, Eye, EyeOff } from 'lucide-react';
import { useState } from 'react';
import { useLogin } from '@/hooks';
import { cn } from '@/lib/utils';

const schema = z.object({
  email: z.string().email('Enter a valid email'),
  password: z.string().min(1, 'Password is required'),
});

type FormData = z.infer<typeof schema>;

export default function LoginPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirect = searchParams.get('redirect') || '/dashboard';
  const [showPass, setShowPass] = useState(false);
  const login = useLogin();

  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = (data: FormData) => {
    login.mutate(data, {
      onSuccess: () => {
        toast.success('Welcome back!');
        router.push(redirect);
      },
      onError: () => toast.error('Invalid email or password'),
    });
  };

  return (
    <div className="min-h-screen bg-cream-50 dark:bg-slate-900 flex">
      {/* Left decorative panel */}
      <div className="hidden lg:flex lg:w-1/2 bg-teal-950 relative overflow-hidden flex-col justify-center px-16">
        <div className="absolute inset-0 arabesque-bg opacity-40" />
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-16">
            <div className="w-10 h-10 rounded-xl bg-teal-600 flex items-center justify-center">
              <Stethoscope className="w-6 h-6 text-white" />
            </div>
            <span className="font-display text-2xl text-white font-semibold">Darul-Shifa&apos;i</span>
          </div>

          <p className="font-arabic text-gold-400 text-3xl mb-4">دار الشفاء</p>
          <h2 className="font-display text-5xl font-bold text-white leading-tight mb-6">
            Welcome back to your health portal
          </h2>
          <p className="text-teal-300/70 text-lg leading-relaxed">
            Access your consultations, prescriptions, and medical history — all in one secure place.
          </p>
        </div>
        <div className="absolute bottom-0 right-0 w-64 h-64 rounded-full bg-teal-600/10 blur-3xl" />
      </div>

      {/* Right form */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-12">
        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <div className="flex items-center gap-2 mb-8 lg:hidden">
            <div className="w-8 h-8 rounded-lg bg-teal-700 flex items-center justify-center">
              <Stethoscope className="w-4 h-4 text-white" />
            </div>
            <span className="font-display text-xl font-semibold text-slate-800 dark:text-white">Darul-Shifa&apos;i</span>
          </div>

          <h1 className="font-display text-3xl font-bold text-slate-800 dark:text-slate-100 mb-2">Sign in</h1>
          <p className="text-slate-500 dark:text-slate-400 mb-8">
            Don&apos;t have an account?{' '}
            <Link href="/register" className="text-teal-700 dark:text-teal-400 hover:underline font-medium">Create one</Link>
          </p>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Email address</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  {...register('email')}
                  type="email"
                  placeholder="you@example.com"
                  className={cn('input pl-10', errors.email && 'border-red-400 focus:ring-red-400')}
                />
              </div>
              {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email.message}</p>}
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Password</label>
                <Link href="/forgot-password" className="text-xs text-teal-700 dark:text-teal-400 hover:underline">Forgot password?</Link>
              </div>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  {...register('password')}
                  type={showPass ? 'text' : 'password'}
                  placeholder="••••••••"
                  className={cn('input pl-10 pr-10', errors.password && 'border-red-400 focus:ring-red-400')}
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {errors.password && <p className="mt-1 text-xs text-red-500">{errors.password.message}</p>}
            </div>

            <button
              type="submit"
              disabled={login.isPending}
              className="btn-primary w-full justify-center text-base py-3.5 mt-2"
            >
              {login.isPending ? 'Signing in...' : 'Sign In'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
