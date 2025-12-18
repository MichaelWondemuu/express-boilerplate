import { SaleEntity } from "../entity/sale.entity.js";
import { BaseRepository } from "@/shared/repository/base.repository.js";

export class SalesRepository extends BaseRepository {
  constructor({ AppDataSource }) {
    super({ AppDataSource, Entity: SaleEntity });
  }
}
