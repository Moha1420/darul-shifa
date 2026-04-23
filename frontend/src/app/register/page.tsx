'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { toast } from 'sonner';
import { Stethoscope, Mail, Lock, User, Phone } from 'lucide-react';
import { useRegister } from '@/hooks';
import { cn } from '@/lib/utils';

const schema = z.object({
  firstName: z.string().min(2, 'First name is required'),
  lastName: z.string().min(2, 'Last name is required'),
  email: z.string().email('Enter a valid email'),
  phone: z.string().optional(),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  confirmPassword: z.string(),
}).refine((d) => d.password === d.confirmPassword, {
  message: 'Passwords do not match',
  path: ['confirmPassword'],
});

type FormData = z.infer<typeof schema>;

export default function RegisterPage() {
  const router = useRouter();
  const register_ = useRegister();

  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = ({ confirmPassword, ...data }: FormData) => {
    register_.mutate(data, {
      onSuccess: () => {
        toast.success('Account created! Welcome to Darul-Shifa\'i.');
        router.push('/dashboard');
      },
      onError: (err: any) => {
        const msg = err?.response?.data?.message || 'Registration failed';
        toast.error(msg);
      },
    });
  };

  return (
    <div className="min-h-screen bg-cream-50 dark:bg-slate-900 flex">
      {/* Left decorative panel */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-teal-700 to-teal-950 relative overflow-hidden flex-col justify-center px-16">
        <div className="absolute inset-0 arabesque-bg opacity-30" />
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-16">
            <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center backdrop-blur-sm">
              <Stethoscope className="w-6 h-6 text-white" />
            </div>
            <span className="font-display text-2xl text-white font-semibold">Darul-Shifa&apos;i</span>
          </div>

          <h2 className="font-display text-5xl font-bold text-white leading-tight mb-6">
            Your health journey starts here
          </h2>
          <ul className="space-y-4">
            {[
              'Free account — no credit card required',
              'Access 500+ certified physicians',
              'Secure, encrypted consultations',
              'Digital prescriptions & notes',
            ].map((item) => (
              <li key={item} className="flex items-center gap-3 text-teal-200">
                <div className="w-5 h-5 rounded-full bg-teal-400/30 flex items-center justify-center flex-shrink-0">
                  <div className="w-2 h-2 rounded-full bg-teal-300" />
                </div>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Right form */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-12 overflow-y-auto">
        <div className="w-full max-w-md">
          <div className="flex items-center gap-2 mb-8 lg:hidden">
            <div className="w-8 h-8 rounded-lg bg-teal-700 flex items-center justify-center">
              <Stethoscope className="w-4 h-4 text-white" />
            </div>
            <span className="font-display text-xl font-semibold text-slate-800 dark:text-white">Darul-Shifa&apos;i</span>
          </div>

          <h1 className="font-display text-3xl font-bold text-slate-800 dark:text-slate-100 mb-2">Create account</h1>
          <p className="text-slate-500 dark:text-slate-400 mb-8">
            Already have an account?{' '}
            <Link href="/login" className="text-teal-700 dark:text-teal-400 hover:underline font-medium">Sign in</Link>
          </p>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              {(['firstName', 'lastName'] as const).map((field) => (
                <div key={field}>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                    {field === 'firstName' ? 'First name' : 'Last name'}
                  </label>
                  <div className="relative">
                    <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                      {...register(field)}
                      placeholder={field === 'firstName' ? 'Ahmad' : 'Al-Rashid'}
                      className={cn('input pl-10', errors[field] && 'border-red-400')}
                    />
                  </div>
                  {errors[field] && <p className="mt-1 text-xs text-red-500">{errors[field]?.message}</p>}
                </div>
              ))}
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Email address</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input {...register('email')} type="email" placeholder="you@example.com" className={cn('input pl-10', errors.email && 'border-red-400')} />
              </div>
              {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Phone (optional)</label>
              <div className="relative">
                <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input {...register('phone')} type="tel" placeholder="+1 (555) 000-0000" className="input pl-10" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Password</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input {...register('password')} type="password" placeholder="Min. 8 characters" className={cn('input pl-10', errors.password && 'border-red-400')} />
              </div>
              {errors.password && <p className="mt-1 text-xs text-red-500">{errors.password.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Confirm password</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input {...register('confirmPassword')} type="password" placeholder="Repeat password" className={cn('input pl-10', errors.confirmPassword && 'border-red-400')} />
              </div>
              {errors.confirmPassword && <p className="mt-1 text-xs text-red-500">{errors.confirmPassword.message}</p>}
            </div>

            <p className="text-xs text-slate-400 pt-1">
              By creating an account you agree to our{' '}
              <Link href="/terms" className="underline">Terms of Service</Link> and{' '}
              <Link href="/privacy" className="underline">Privacy Policy</Link>.
            </p>

            <button type="submit" disabled={register_.isPending} className="btn-primary w-full justify-center text-base py-3.5">
              {register_.isPending ? 'Creating account...' : 'Create Account'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
