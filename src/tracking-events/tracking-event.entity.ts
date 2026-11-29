
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Package } from '../packages/package.entity';

@Entity('tracking_events')
export class TrackingEvent {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Package, (pkg) => pkg.trackingEvents, {
    nullable: false,
  })
  @JoinColumn({ name: 'package_id' })
  package: Package;

  @Column()
  status: string;

  @Column({ nullable: true })
  location: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column({
    name: 'event_date',
    type: 'timestamp',
    default: () => 'CURRENT_TIMESTAMP',
  })
  eventDate: Date;
}
