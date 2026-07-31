import { Entity, Column, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';

@Entity('model_costs')
export class ModelCost {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  modelId: string;

  @Column()
  name: string;

  @Column({ type: 'float' })
  costPerCall: number;

  @Column({ type: 'float', nullable: true })
  costPerUnit: number;

  @Column({ nullable: true })
  unit: string;

  @UpdateDateColumn()
  updatedAt: Date;
}
