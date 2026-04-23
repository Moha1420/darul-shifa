import {
  Injectable,
  NotFoundException,
  ForbiddenException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import {
  Appointment,
  AppointmentStatus,
} from './entities/appointment.entity';
import { CreateAppointmentDto } from './dto/create-appointment.dto';
import { UpdateAppointmentDto } from './dto/update-appointment.dto';
import { DoctorsService } from '../doctors/doctors.service';
import { UsersService } from '../users/users.service';
import { UserRole } from '../users/entities/user.entity';

@Injectable()
export class AppointmentsService {
  constructor(
    @InjectRepository(Appointment)
    private appointmentsRepo: Repository<Appointment>,
    private doctorsService: DoctorsService,
    private usersService: UsersService,
  ) {}

  async create(patientId: string, dto: CreateAppointmentDto) {
    const patient = await this.usersService.findById(patientId);
    const doctor = await this.doctorsService.findOne(dto.doctorId);

    // Check for scheduling conflicts
    const conflict = await this.appointmentsRepo.findOne({
      where: {
        doctor: { id: dto.doctorId },
        scheduledAt: dto.scheduledAt,
        status: AppointmentStatus.CONFIRMED,
      },
    });
    if (conflict) throw new BadRequestException('Time slot already booked');

    const appointment = this.appointmentsRepo.create({
      patient,
      doctor,
      scheduledAt: dto.scheduledAt,
      durationMinutes: dto.durationMinutes || doctor.sessionDurationMinutes,
      type: dto.type,
      chiefComplaint: dto.chiefComplaint,
      fee: doctor.consultationFee,
      status: AppointmentStatus.PENDING,
    });

    return this.appointmentsRepo.save(appointment);
  }

  async findForUser(userId: string, role: UserRole, status?: string) {
    const qb = this.appointmentsRepo
      .createQueryBuilder('apt')
      .leftJoinAndSelect('apt.patient', 'patient')
      .leftJoinAndSelect('apt.doctor', 'doctor')
      .leftJoinAndSelect('doctor.user', 'doctorUser');

    if (role === UserRole.PATIENT) {
      qb.where('patient.id = :userId', { userId });
    } else if (role === UserRole.DOCTOR) {
      qb.where('doctorUser.id = :userId', { userId });
    }

    if (status) {
      qb.andWhere('apt.status = :status', { status });
    }

    return qb.orderBy('apt.scheduledAt', 'DESC').getMany();
  }

  async findOne(id: string, requesterId: string) {
    const apt = await this.appointmentsRepo.findOne({
      where: { id },
      relations: ['patient', 'doctor', 'doctor.user'],
    });
    if (!apt) throw new NotFoundException('Appointment not found');

    const isPatient = apt.patient.id === requesterId;
    const isDoctorUser = apt.doctor.user.id === requesterId;
    if (!isPatient && !isDoctorUser) {
      throw new ForbiddenException('Access denied');
    }

    return apt;
  }

  async cancel(id: string, requesterId: string) {
    const apt = await this.findOne(id, requesterId);
    if (apt.status === AppointmentStatus.COMPLETED) {
      throw new BadRequestException('Cannot cancel a completed appointment');
    }
    apt.status = AppointmentStatus.CANCELLED;
    return this.appointmentsRepo.save(apt);
  }

  async complete(id: string, requesterId: string, dto: UpdateAppointmentDto) {
    const apt = await this.findOne(id, requesterId);
    apt.status = AppointmentStatus.COMPLETED;
    if (dto.notes) apt.notes = dto.notes;
    if (dto.prescriptionNotes) apt.prescriptionNotes = dto.prescriptionNotes;
    return this.appointmentsRepo.save(apt);
  }

  async submitReview(
    id: string,
    patientId: string,
    rating: number,
    review: string,
  ) {
    const apt = await this.findOne(id, patientId);
    if (apt.patient.id !== patientId) {
      throw new ForbiddenException('Only the patient can submit a review');
    }
    if (apt.status !== AppointmentStatus.COMPLETED) {
      throw new BadRequestException('Can only review completed appointments');
    }
    apt.patientRating = rating;
    apt.patientReview = review;
    return this.appointmentsRepo.save(apt);
  }
}
