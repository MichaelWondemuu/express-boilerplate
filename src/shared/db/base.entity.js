import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  PrimaryGeneratedColumn,
  UpdateDateColumn
} from 'typeorm';

export class BaseEntity {
  @PrimaryGeneratedColumn('uuid')
  id;

  @Column({ type: 'uuid', nullable: true })
  organizationId;

  @Column({ type: 'uuid', nullable: true })
  branchId;

  @CreateDateColumn({ type: 'timestamptz' })
  createdAt;

  @UpdateDateColumn({ type: 'timestamptz' })
  updatedAt;

  @DeleteDateColumn({ type: 'timestamptz' })
  deletedAt;

  @Column({ type: 'uuid', nullable: true })
  createdBy;

  @Column({ type: 'uuid', nullable: true })
  updatedBy;

  @Column({ type: 'uuid', nullable: true })
  deletedBy;
}
