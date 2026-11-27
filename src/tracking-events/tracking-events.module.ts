import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TrackingEventsService } from './tracking-events.service';
import { TrackingEventsController } from './tracking-events.controller';
import { TrackingEvent } from './tracking-event.entity';

@Module({
  imports: [TypeOrmModule.forFeature([TrackingEvent])],
  providers: [TrackingEventsService],
  controllers: [TrackingEventsController],
})
export class TrackingEventsModule {}