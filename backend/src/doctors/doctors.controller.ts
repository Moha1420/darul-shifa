import {
  Controller,
  Get,
  Post,
  Patch,
  Param,
  Body,
  Query,
  UseGuards,
  Request,
  ParseUUIDPipe,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiQuery } from '@nestjs/swagger';
import { DoctorsService } from './doctors.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { UserRole } from '../users/entities/user.entity';
import { DoctorStatus } from './entities/doctor.entity';

@ApiTags('Doctors')
@Controller('doctors')
export class DoctorsController {
  constructor(private doctorsService: DoctorsService) {}

  @Get()
  @ApiOperation({ summary: 'List all verified doctors' })
  @ApiQuery({ name: 'specialty', required: false })
  @ApiQuery({ name: 'language', required: false })
  @ApiQuery({ name: 'page', required: false, type: Number })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  findAll(
    @Query('specialty') specialty?: string,
    @Query('language') language?: string,
    @Query('page') page = 1,
    @Query('limit') limit = 10,
  ) {
    return this.doctorsService.findAll({ specialty, language, page: +page, limit: +limit });
  }

  @Get('specialties')
  @ApiOperation({ summary: 'List all available specialties' })
  getSpecialties() {
    return this.doctorsService.getSpecialties();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get doctor profile by ID' })
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.doctorsService.findOne(id);
  }

  @Get(':id/availability')
  @ApiOperation({ summary: 'Get doctor availability slots' })
  getAvailability(
    @Param('id', ParseUUIDPipe) id: string,
    @Query('date') date: string,
  ) {
    return this.doctorsService.getAvailableSlots(id, date);
  }

  @Patch(':id/verify')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: '[Admin] Verify a doctor' })
  verifyDoctor(
    @Param('id', ParseUUIDPipe) id: string,
    @Body('status') status: DoctorStatus,
  ) {
    return this.doctorsService.updateStatus(id, status);
  }
}
