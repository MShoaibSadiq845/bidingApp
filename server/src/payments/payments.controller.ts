import { Controller, Post, Get, Body, Param, UseGuards, Request } from '@nestjs/common';
import { PaymentsService } from './payments.service';
import { CreatePaymentDto } from './dto/create-payment.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('payments')
export class PaymentsController {
  constructor(private readonly paymentsService: PaymentsService) {}

  @UseGuards(JwtAuthGuard)
  @Post()
  async processPayment(@Body() createPaymentDto: CreatePaymentDto, @Request() req: any) {
    return this.paymentsService.processPayment(createPaymentDto, req.user._id);
  }

  @Get('car/:carId')
  async getPaymentByCar(@Param('carId') carId: string) {
    return this.paymentsService.getPaymentByCar(carId);
  }
}
