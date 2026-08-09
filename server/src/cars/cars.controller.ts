import { Controller, Get, Post, Body, Param, Query, UseGuards, Request, UseInterceptors, UploadedFile, BadRequestException } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { CarsService } from './cars.service';
import { CreateCarDto } from './dto/create-car.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CloudinaryService } from '../cloudinary/cloudinary.service';

@Controller('cars')
export class CarsController {
  constructor(
    private readonly carsService: CarsService,
    private readonly cloudinaryService: CloudinaryService,
  ) { }

  @UseGuards(JwtAuthGuard)
  @Post()
  @UseInterceptors(FileInterceptor('photo'))
  async create(
    @Body() body: any,
    @UploadedFile() file: Express.Multer.File,
    @Request() req: any
  ) {
    if (!file) {
      throw new BadRequestException('Car photo is required');
    }

    const uploadResult = await this.cloudinaryService.uploadFile(file).catch(() => {
      throw new BadRequestException('Failed to upload image');
    });

    const createCarDto: CreateCarDto = {
      ...body,
      year: body.year ? parseInt(body.year) : new Date().getFullYear(),
      startingPrice: body.startingPrice ? parseFloat(body.startingPrice) : 0,
      minIncrement: body.minIncrement ? parseFloat(body.minIncrement) : 100,
      mileage: body.mileage ? parseInt(body.mileage) : 0,
      durationHours: body.durationHours ? parseInt(body.durationHours) : 72,
      photos: [uploadResult.secure_url],
    };

    return this.carsService.create(createCarDto, req.user._id);
  }

  @Get()
  async findAll(
    @Query('search') search?: string,
    @Query('make') make?: string,
    @Query('model') model?: string,
    @Query('year') year?: number,
    @Query('category') category?: string,
    @Query('minPrice') minPrice?: number,
    @Query('maxPrice') maxPrice?: number,
    @Query('status') status?: string,
  ) {
    return this.carsService.findAll({ search, make, model, year, category, minPrice, maxPrice, status });
  }

  @Get('filters')
  async getFilterOptions() {
    return this.carsService.getFilterOptions();
  }

  @Get('categories')
  async getCategories() {
    return this.carsService.getCategories();
  }

  @UseGuards(JwtAuthGuard)
  @Get('my-cars')
  async getMyCars(@Request() req: any) {
    return this.carsService.findBySeller(req.user._id);
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.carsService.findOne(id);
  }
}
