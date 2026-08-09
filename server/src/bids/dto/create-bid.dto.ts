import { IsNotEmpty, IsNumber, IsString, Min } from 'class-validator';

export class CreateBidDto {
  @IsString()
  @IsNotEmpty()
  carId: string;

  @IsNumber()
  @Min(1)
  amount: number;
}
