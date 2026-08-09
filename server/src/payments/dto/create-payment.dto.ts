import { IsNotEmpty, IsNumber, IsString } from 'class-validator';

export class CreatePaymentDto {
  @IsString()
  @IsNotEmpty()
  carId: string;

  @IsNumber()
  @IsNotEmpty()
  amount: number;
}
