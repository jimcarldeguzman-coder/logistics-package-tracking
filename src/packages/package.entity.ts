import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity('packages')
export class Package {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'tracking_number', unique: true })
  trackingNumber: string;

  @Column({ name: 'sender_id' })
  senderId: number;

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

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}