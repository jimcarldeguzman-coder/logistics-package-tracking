
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TrackingEventsService } from './tracking-events.service';
import { TrackingEventsController } from './tracking-events.controller';
import { TrackingEvent } from './tracking-event.entity';
import { Package } from '../packages/package.entity';

@Module({
  imports: [TypeOrmModule.forFeature([TrackingEvent, Package])],
  providers: [TrackingEventsService],
  controllers: [TrackingEventsController],
})
export class TrackingEventsModule {}
