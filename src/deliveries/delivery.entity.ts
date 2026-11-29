

import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Package } from '../packages/package.entity';
import { User } from '../users/user.entity';

@Entity('deliveries')
export class Delivery {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Package, (pkg) => pkg.deliveries, {
    nullable: false,
  })
  @JoinColumn({ name: 'package_id' })
  package: Package;

  @ManyToOne(() => User, { nullable: true })
  @JoinColumn({ name: 'courier_id' })
  courier: User | null;

  @Column({ name: 'pickup_date', type: 'datetime', nullable: true })
  pickupDate: Date;

  @Column({ name: 'estimated_delivery', type: 'datetime', nullable: true })
  estimatedDelivery: Date;

  @Column({ name: 'actual_delivery', type: 'datetime', nullable: true })
  actualDelivery: Date;

  @Column({
    name: 'delivery_status',
    type: 'enum',
    enum: ['assigned', 'picked_up', 'in_transit', 'delivered', 'failed'],
    default: 'assigned',
  })
  deliveryStatus: string;

  @Column({ name: 'delivery_notes', type: 'text', nullable: true })
  deliveryNotes: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}
