import { Entity, Column } from "typeorm";
import { BaseEntity } from "@/shared/db/base.entity.js";

@Entity("purchase_orders")
export class PurchaseOrderEntity extends BaseEntity {
  @Column({ type: "varchar", length: 50 })
  poNumber;

  @Column({ type: "varchar", length: 20, default: "DRAFT" })
  status;
}
