import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  ParseIntPipe,
} from '@nestjs/common';

import { TrackingEventsService } from './tracking-events.service';
import { TrackingEvent } from './tracking-event.entity';

@Controller('api/v1/tracking-events')
export class TrackingEventsController {
  constructor(
    private readonly trackingEventsService: TrackingEventsService,
  ) {}

  @Post()
  create(@Body() data: Partial<TrackingEvent>) {
    return this.trackingEventsService.create(data);
  }

  @Get()
  findAll() {
    return this.trackingEventsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.trackingEventsService.findOne(id);
  }
}