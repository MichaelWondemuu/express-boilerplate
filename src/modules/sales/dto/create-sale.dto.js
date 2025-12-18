import { Transform } from "class-transformer";
import { IsString, IsNumber, IsOptional, MaxLength, Min } from "class-validator";

export class CreateSaleDto {
  @Transform(({ value }) => (typeof value === "string" ? value.trim() : value))
  @IsString()
  @MaxLength(50)
  saleNumber;

  @Transform(({ value }) => parseFloat(value))
  @IsOptional()
  @IsNumber()
  @Min(0)
  totalAmount;
}

export class UpdateSaleDto {
  @Transform(({ value }) => (typeof value === "string" ? value.trim() : value))
  @IsOptional()
  @IsString()
  @MaxLength(50)
  saleNumber;

  @Transform(({ value }) => parseFloat(value))
  @IsOptional()
  @IsNumber()
  @Min(0)
  totalAmount;
}
