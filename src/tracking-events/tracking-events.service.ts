import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TrackingEvent } from './tracking-event.entity';

@Injectable()
export class TrackingEventsService {
  constructor(
    @InjectRepository(TrackingEvent)
    private readonly trackingRepository: Repository<TrackingEvent>,
  ) {}

  create(data: Partial<TrackingEvent>) {
    const newEvent = this.trackingRepository.create(data);
    return this.trackingRepository.save(newEvent);
  }

  findAll() {
    return this.trackingRepository.find();
  }

  async findOne(id: number) {
    const event = await this.trackingRepository.findOne({
      where: { id },
    });

    if (!event) {
      throw new NotFoundException('Tracking event not found');
    }

    return event;
  }
}