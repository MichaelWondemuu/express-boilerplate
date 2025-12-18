import { Transform } from "class-transformer";
import { IsString, IsNumber, IsOptional, MaxLength, Min } from "class-validator";

export class CreateInvoiceDto {
  @Transform(({ value }) => (typeof value === "string" ? value.trim() : value))
  @IsString()
  @MaxLength(50)
  invoiceNumber;

  @Transform(({ value }) => parseFloat(value))
  @IsOptional()
  @IsNumber()
  @Min(0)
  totalAmount;
}

export class UpdateInvoiceDto {
  @Transform(({ value }) => (typeof value === "string" ? value.trim() : value))
  @IsOptional()
  @IsString()
  @MaxLength(50)
  invoiceNumber;

  @Transform(({ value }) => parseFloat(value))
  @IsOptional()
  @IsNumber()
  @Min(0)
  totalAmount;
}
