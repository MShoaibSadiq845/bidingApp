import { IsArray, IsNotEmpty, IsNumber, IsOptional, IsString, Min } from 'class-validator';

export class CreateCarDto {
  @IsString()
  @IsNotEmpty()
  title: string;

  @IsString()
  @IsNotEmpty()
  make: string;

  @IsString()
  @IsNotEmpty()
  model: string;

  @IsNumber()
  @Min(1900)
  year: number;

  @IsString()
  @IsNotEmpty()
  category: string; // sedan, sports, hatchback, suv, convertible, truck, coupe

  @IsString()
  @IsNotEmpty()
  sellerType: string;

  @IsString()
  @IsOptional()
  sellerFirstName?: string;

  @IsString()
  @IsOptional()
  sellerLastName?: string;

  @IsString()
  @IsOptional()
  sellerEmail?: string;

  @IsString()
  @IsOptional()
  sellerPhone?: string;

  @IsString()
  @IsNotEmpty()
  vin: string;

  @IsString()
  @IsOptional()
  engineSize?: string;

  @IsString()
  @IsOptional()
  paint?: string;

  @IsString()
  @IsOptional()
  hasGccSpecs?: string;

  @IsString()
  @IsOptional()
  accidentHistory?: string;

  @IsString()
  @IsOptional()
  serviceHistory?: string;

  @IsString()
  @IsOptional()
  isModified?: string;

  @IsNumber()
  @Min(0)
  startingPrice: number;

  @IsNumber()
  @IsOptional()
  minIncrement?: number;

  @IsArray()
  @IsOptional()
  photos?: string[];

  @IsString()
  @IsNotEmpty()
  description: string;

  @IsString()
  @IsOptional()
  fuelType?: string;

  @IsString()
  @IsOptional()
  transmission?: string;

  @IsNumber()
  @IsOptional()
  mileage?: number;

  @IsNumber()
  @IsOptional()
  durationHours?: number;
}
