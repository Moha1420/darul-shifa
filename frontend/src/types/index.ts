// ─── User / Auth ────────────────────────────────────────────────
export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: 'patient' | 'doctor' | 'admin';
  phone?: string;
  gender?: 'male' | 'female' | 'other';
  avatarUrl?: string;
  createdAt: string;
}

// ─── Doctor ──────────────────────────────────────────────────────
export interface Doctor {
  id: string;
  user: User;
  specialty: string;
  subSpecialty?: string;
  licenseNumber: string;
  yearsOfExperience: number;
  bio?: string;
  languages: string[];
  consultationFee: number;
  sessionDurationMinutes: number;
  status: 'pending' | 'verified' | 'suspended';
  rating: number;
  totalReviews: number;
  totalConsultations: number;
  profileImageUrl?: string;
  availability?: Record<string, { start: string; end: string }[]>;
  createdAt: string;
}

// ─── Appointment ─────────────────────────────────────────────────
export type AppointmentStatus =
  | 'pending'
  | 'confirmed'
  | 'in_progress'
  | 'completed'
  | 'cancelled'
  | 'no_show';

export type ConsultationType = 'video' | 'audio' | 'chat';

export interface Appointment {
  id: string;
  patient: User;
  doctor: Doctor;
  scheduledAt: string;
  durationMinutes: number;
  status: AppointmentStatus;
  type: ConsultationType;
  chiefComplaint?: string;
  notes?: string;
  prescriptionNotes?: string;
  meetingUrl?: string;
  fee: number;
  isPaid: boolean;
  patientRating?: number;
  patientReview?: string;
  createdAt: string;
}

// ─── API Responses ───────────────────────────────────────────────
export interface PaginatedResponse<T> {
  data: T[];
  meta: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };
}

export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  user: User;
}
