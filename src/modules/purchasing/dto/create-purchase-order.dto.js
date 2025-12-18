import { Transform } from "class-transformer";
import { IsString, IsOptional, MaxLength } from "class-validator";

export class CreatePurchaseOrderDto {
  @Transform(({ value }) => (typeof value === "string" ? value.trim() : value))
  @IsString()
  @MaxLength(50)
  poNumber;

  @Transform(({ value }) => (typeof value === "string" ? value.trim().toUpperCase() : value))
  @IsOptional()
  @IsString()
  @MaxLength(20)
  status;
}

export class UpdatePurchaseOrderDto {
  @Transform(({ value }) => (typeof value === "string" ? value.trim() : value))
  @IsOptional()
  @IsString()
  @MaxLength(50)
  poNumber;

  @Transform(({ value }) => (typeof value === "string" ? value.trim().toUpperCase() : value))
  @IsOptional()
  @IsString()
  @MaxLength(20)
  status;
}
