import { Transform } from "class-transformer";
import { IsUUID, IsDateString, IsOptional } from "class-validator";

export class CreateSessionDto {
  @IsUUID()
  userId;

  @IsDateString()
  expiresAt;
}

export class UpdateSessionDto {
  @IsOptional()
  @IsUUID()
  userId;

  @IsOptional()
  @IsDateString()
  expiresAt;
}
