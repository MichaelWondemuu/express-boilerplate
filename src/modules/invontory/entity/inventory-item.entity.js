import { Entity, Column } from "typeorm";
import { BaseEntity } from "@/shared/db/base.entity.js";

@Entity("inventory_items")
export class InventoryItemEntity extends BaseEntity {
  @Column({ type: "varchar", length: 200 })
  name;

  @Column({ type: "int", default: 0 })
  quantityOnHand;
}
