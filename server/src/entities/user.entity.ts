import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, OneToMany } from 'typeorm';
import { Project } from './project.entity';
import { Task } from './task.entity';
import { GalleryItem } from './gallery-item.entity';
import { CreditLedger } from './credit-ledger.entity';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  email: string;

  @Column()
  password: string;

  @Column({ nullable: true })
  name: string;

  @Column({ type: 'float', default: 0 })
  credits: number;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @OneToMany(() => Project, (project) => project.user)
  projects: Project[];

  @OneToMany(() => Task, (task) => task.user)
  tasks: Task[];

  @OneToMany(() => GalleryItem, (item) => item.user)
  galleryItems: GalleryItem[];

  @OneToMany(() => CreditLedger, (ledger) => ledger.user)
  creditLedger: CreditLedger[];
}
