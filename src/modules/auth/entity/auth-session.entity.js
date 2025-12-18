import { Entity, Column } from "typeorm";
import { BaseEntity } from "@/shared/db/base.entity.js";

@Entity("auth_sessions")
export class AuthSessionEntity extends BaseEntity {
  @Column({ type: "uuid" })
  userId;

  @Column({ type: "timestamptz" })
  expiresAt;
}
