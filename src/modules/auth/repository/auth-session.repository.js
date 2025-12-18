import { AuthSessionEntity } from "../entity/auth-session.entity.js";
import { BaseRepository } from "@/shared/repository/base.repository.js";

export class AuthSessionRepository extends BaseRepository {
  constructor({ AppDataSource }) {
    super({ AppDataSource, Entity: AuthSessionEntity });
  }
}
