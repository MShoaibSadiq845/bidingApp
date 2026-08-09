import { Controller, Post, Get, Body, Param, UseGuards, Request } from '@nestjs/common';
import { BidsService } from './bids.service';
import { CreateBidDto } from './dto/create-bid.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('bids')
export class BidsController {
  constructor(private readonly bidsService: BidsService) {}

  @UseGuards(JwtAuthGuard)
  @Post()
  async placeBid(@Body() createBidDto: CreateBidDto, @Request() req: any) {
    return this.bidsService.placeBid(createBidDto, req.user._id);
  }

  @Get('car/:carId')
  async getBidsForCar(@Param('carId') carId: string) {
    return this.bidsService.getBidsForCar(carId);
  }

  @UseGuards(JwtAuthGuard)
  @Get('my-bids')
  async getUserBids(@Request() req: any) {
    return this.bidsService.getUserBids(req.user._id);
  }
}
