import { InvoiceEntity } from "../entity/invoice.entity.js";
import { BaseRepository } from "@/shared/repository/base.repository.js";

export class InvoiceRepository extends BaseRepository {
  constructor({ AppDataSource }) {
    super({ AppDataSource, Entity: InvoiceEntity });
  }
}
