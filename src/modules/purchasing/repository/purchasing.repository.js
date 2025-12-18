import { PurchaseOrderEntity } from "../entity/purchase-order.entity.js";
import { BaseRepository } from "@/shared/repository/base.repository.js";

export class PurchasingRepository extends BaseRepository {
  constructor({ AppDataSource }) {
    super({ AppDataSource, Entity: PurchaseOrderEntity });
  }
}
