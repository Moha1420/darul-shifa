import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private usersRepo: Repository<User>,
  ) {}

  async create(data: Partial<User>): Promise<User> {
    const user = this.usersRepo.create(data);
    return this.usersRepo.save(user);
  }

  async findByEmail(email: string): Promise<User | null> {
    return this.usersRepo.findOne({ where: { email } });
  }

  async findById(id: string): Promise<User> {
    const user = await this.usersRepo.findOne({ where: { id } });
    if (!user) throw new NotFoundException('User not found');
    return user;
  }

  async setRefreshToken(userId: string, token: string): Promise<void> {
    await this.usersRepo.update(userId, { refreshToken: token });
  }

  async clearRefreshToken(userId: string): Promise<void> {
    await this.usersRepo.update(userId, { refreshToken: null });
  }

  async updateProfile(userId: string, data: Partial<User>): Promise<User> {
    await this.usersRepo.update(userId, data);
    return this.findById(userId);
  }
}
