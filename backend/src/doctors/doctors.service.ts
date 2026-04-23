import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Doctor, DoctorStatus } from './entities/doctor.entity';

interface FindAllOptions {
  specialty?: string;
  language?: string;
  page: number;
  limit: number;
}

@Injectable()
export class DoctorsService {
  constructor(
    @InjectRepository(Doctor)
    private doctorsRepo: Repository<Doctor>,
  ) {}

  async findAll({ specialty, language, page, limit }: FindAllOptions) {
    const qb = this.doctorsRepo
      .createQueryBuilder('doctor')
      .leftJoinAndSelect('doctor.user', 'user')
      .where('doctor.status = :status', { status: DoctorStatus.VERIFIED })
      .andWhere('user.isActive = true');

    if (specialty) {
      qb.andWhere('LOWER(doctor.specialty) = LOWER(:specialty)', { specialty });
    }

    if (language) {
      qb.andWhere(':language = ANY(doctor.languages)', { language });
    }

    qb.orderBy('doctor.rating', 'DESC')
      .skip((page - 1) * limit)
      .take(limit);

    const [doctors, total] = await qb.getManyAndCount();

    return {
      data: doctors,
      meta: { page, limit, total, pages: Math.ceil(total / limit) },
    };
  }

  async findOne(id: string) {
    const doctor = await this.doctorsRepo.findOne({
      where: { id },
      relations: ['user'],
    });
    if (!doctor) throw new NotFoundException('Doctor not found');
    return doctor;
  }

  async getSpecialties(): Promise<string[]> {
    const results = await this.doctorsRepo
      .createQueryBuilder('doctor')
      .select('DISTINCT doctor.specialty', 'specialty')
      .where('doctor.status = :status', { status: DoctorStatus.VERIFIED })
      .getRawMany();

    return results.map((r) => r.specialty).filter(Boolean);
  }

  async getAvailableSlots(doctorId: string, date: string) {
    const doctor = await this.findOne(doctorId);
    const dayOfWeek = new Date(date).toLocaleDateString('en-US', { weekday: 'long' }).toLowerCase();
    const slots = doctor.availability?.[dayOfWeek] || [];

    // Generate 30-min slots from availability ranges
    const timeSlots: string[] = [];
    for (const { start, end } of slots) {
      let current = new Date(`${date}T${start}`);
      const endTime = new Date(`${date}T${end}`);
      while (current < endTime) {
        timeSlots.push(current.toISOString());
        current = new Date(current.getTime() + doctor.sessionDurationMinutes * 60000);
      }
    }

    return { date, slots: timeSlots };
  }

  async updateStatus(id: string, status: DoctorStatus) {
    const doctor = await this.findOne(id);
    doctor.status = status;
    return this.doctorsRepo.save(doctor);
  }
}
