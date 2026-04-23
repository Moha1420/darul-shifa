import {
  Controller,
  Get,
  Post,
  Patch,
  Param,
  Body,
  UseGuards,
  Request,
  ParseUUIDPipe,
  Query,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiQuery } from '@nestjs/swagger';
import { AppointmentsService } from './appointments.service';
import { CreateAppointmentDto } from './dto/create-appointment.dto';
import { UpdateAppointmentDto } from './dto/update-appointment.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('Appointments')
@Controller('appointments')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class AppointmentsController {
  constructor(private appointmentsService: AppointmentsService) {}

  @Post()
  @ApiOperation({ summary: 'Book a new appointment' })
  create(@Request() req, @Body() dto: CreateAppointmentDto) {
    return this.appointmentsService.create(req.user.sub, dto);
  }

  @Get('my')
  @ApiOperation({ summary: 'Get current user appointments' })
  @ApiQuery({ name: 'status', required: false })
  getMyAppointments(@Request() req, @Query('status') status?: string) {
    return this.appointmentsService.findForUser(req.user.sub, req.user.role, status);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get appointment details' })
  findOne(@Param('id', ParseUUIDPipe) id: string, @Request() req) {
    return this.appointmentsService.findOne(id, req.user.sub);
  }

  @Patch(':id/cancel')
  @ApiOperation({ summary: 'Cancel an appointment' })
  cancel(@Param('id', ParseUUIDPipe) id: string, @Request() req) {
    return this.appointmentsService.cancel(id, req.user.sub);
  }

  @Patch(':id/complete')
  @ApiOperation({ summary: 'Mark appointment as completed (doctor only)' })
  complete(
    @Param('id', ParseUUIDPipe) id: string,
    @Request() req,
    @Body() dto: UpdateAppointmentDto,
  ) {
    return this.appointmentsService.complete(id, req.user.sub, dto);
  }

  @Post(':id/review')
  @ApiOperation({ summary: 'Submit review for completed appointment' })
  review(
    @Param('id', ParseUUIDPipe) id: string,
    @Request() req,
    @Body('rating') rating: number,
    @Body('review') review: string,
  ) {
    return this.appointmentsService.submitReview(id, req.user.sub, rating, review);
  }
}
