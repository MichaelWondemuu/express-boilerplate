import { Transform } from "class-transformer";
import { IsString, IsInt, IsOptional, MaxLength, Min } from "class-validator";

export class CreateInventoryItemDto {
  @Transform(({ value }) => (typeof value === "string" ? value.trim() : value))
  @IsString()
  @MaxLength(200)
  name;

  @Transform(({ value }) => parseInt(value, 10))
  @IsOptional()
  @IsInt()
  @Min(0)
  quantityOnHand;
}

export class UpdateInventoryItemDto {
  @Transform(({ value }) => (typeof value === "string" ? value.trim() : value))
  @IsOptional()
  @IsString()
  @MaxLength(200)
  name;

  @Transform(({ value }) => parseInt(value, 10))
  @IsOptional()
  @IsInt()
  @Min(0)
  quantityOnHand;
}
