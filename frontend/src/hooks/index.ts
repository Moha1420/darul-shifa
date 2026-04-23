import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { useAuthStore } from '@/store/auth.store';
import type { Doctor, Appointment, PaginatedResponse, AuthResponse } from '@/types';

// ─── Auth ────────────────────────────────────────────────────────
export function useLogin() {
  const setAuth = useAuthStore((s) => s.setAuth);
  return useMutation({
    mutationFn: async (payload: { email: string; password: string }) => {
      const { data } = await api.post<AuthResponse>('/auth/login', payload);
      return data;
    },
    onSuccess: ({ user, accessToken, refreshToken }) => {
      setAuth(user as any, accessToken, refreshToken);
    },
  });
}

export function useRegister() {
  const setAuth = useAuthStore((s) => s.setAuth);
  return useMutation({
    mutationFn: async (payload: {
      email: string;
      password: string;
      firstName: string;
      lastName: string;
      phone?: string;
    }) => {
      const { data } = await api.post<AuthResponse>('/auth/register', payload);
      return data;
    },
    onSuccess: ({ user, accessToken, refreshToken }) => {
      setAuth(user as any, accessToken, refreshToken);
    },
  });
}

export function useLogout() {
  const logout = useAuthStore((s) => s.logout);
  return useMutation({
    mutationFn: () => api.post('/auth/logout'),
    onSettled: () => logout(),
  });
}

// ─── Doctors ─────────────────────────────────────────────────────
export function useDoctors(params?: {
  specialty?: string;
  language?: string;
  page?: number;
  limit?: number;
}) {
  return useQuery({
    queryKey: ['doctors', params],
    queryFn: async () => {
      const { data } = await api.get<PaginatedResponse<Doctor>>('/doctors', {
        params,
      });
      return data;
    },
  });
}

export function useDoctor(id: string) {
  return useQuery({
    queryKey: ['doctor', id],
    queryFn: async () => {
      const { data } = await api.get<Doctor>(`/doctors/${id}`);
      return data;
    },
    enabled: !!id,
  });
}

export function useSpecialties() {
  return useQuery({
    queryKey: ['specialties'],
    queryFn: async () => {
      const { data } = await api.get<string[]>('/doctors/specialties');
      return data;
    },
    staleTime: 10 * 60 * 1000,
  });
}

export function useDoctorAvailability(doctorId: string, date: string) {
  return useQuery({
    queryKey: ['availability', doctorId, date],
    queryFn: async () => {
      const { data } = await api.get<{ date: string; slots: string[] }>(
        `/doctors/${doctorId}/availability`,
        { params: { date } },
      );
      return data;
    },
    enabled: !!doctorId && !!date,
  });
}

// ─── Appointments ────────────────────────────────────────────────
export function useMyAppointments(status?: string) {
  return useQuery({
    queryKey: ['appointments', 'my', status],
    queryFn: async () => {
      const { data } = await api.get<Appointment[]>('/appointments/my', {
        params: { status },
      });
      return data;
    },
  });
}

export function useAppointment(id: string) {
  return useQuery({
    queryKey: ['appointment', id],
    queryFn: async () => {
      const { data } = await api.get<Appointment>(`/appointments/${id}`);
      return data;
    },
    enabled: !!id,
  });
}

export function useBookAppointment() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (payload: {
      doctorId: string;
      scheduledAt: string;
      type: string;
      chiefComplaint?: string;
    }) => {
      const { data } = await api.post<Appointment>('/appointments', payload);
      return data;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ['appointments'] }),
  });
}

export function useCancelAppointment() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => api.patch(`/appointments/${id}/cancel`),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['appointments'] }),
  });
}
