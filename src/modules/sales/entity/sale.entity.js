import { Entity, Column } from "typeorm";
import { BaseEntity } from "@/shared/db/base.entity.js";

@Entity("sales")
export class SaleEntity extends BaseEntity {
  @Column({ type: "varchar", length: 50 })
  saleNumber;

  @Column({ type: "numeric", precision: 12, scale: 2, default: 0 })
  totalAmount;
}
