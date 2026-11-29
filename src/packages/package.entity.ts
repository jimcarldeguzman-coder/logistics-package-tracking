
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Delivery } from '../deliveries/delivery.entity';
import { TrackingEvent } from '../tracking-events/tracking-event.entity';
import { User } from '../users/user.entity';

@Entity('packages')
export class Package {
  @PrimaryGeneratedColumn()
  id: number;
  
  @Column({ name: 'tracking_number', unique: true })
trackingNumber: string;

  @ManyToOne(() => User, { nullable: false })
  @JoinColumn({ name: 'sender_id' })
  sender: User;

  @Column({ name: 'receiver_name' })
  receiverName: string;

  @Column({ nullable: true })
  description: string;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  weight: number;

  @Column({
    type: 'enum',
    enum: [
      'pending',
      'picked_up',
      'in_transit',
      'out_for_delivery',
      'delivered',
      'cancelled',
    ],
    default: 'pending',
  })
  status: string;

  @OneToMany(() => Delivery, (delivery) => delivery.package)
  deliveries: Delivery[];

  @OneToMany(() => TrackingEvent, (trackingEvent) => trackingEvent.package)
  trackingEvents: TrackingEvent[];

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}
