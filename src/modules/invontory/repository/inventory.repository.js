import { InventoryItemEntity } from "../entity/inventory-item.entity.js";
import { BaseRepository } from "@/shared/repository/base.repository.js";

export class InventoryRepository extends BaseRepository {
  constructor({ AppDataSource }) {
    super({ AppDataSource, Entity: InventoryItemEntity });
  }
}
