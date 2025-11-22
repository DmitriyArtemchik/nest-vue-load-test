import { IsOptional, IsNumberString, Min, Max } from 'class-validator';
import { Transform } from 'class-transformer';

export class GetItemsDto {
  @IsOptional()
  @Transform(({ value }) => parseInt(value, 10))
  @IsNumberString()
  @Min(1)
  @Max(1000)
  limit?: number = 20;

  @IsOptional()
  @Transform(({ value }) => parseInt(value, 10))
  @IsNumberString()
  @Min(0)
  offset?: number = 0;
}