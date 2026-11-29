
import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TrackingEvent } from './tracking-event.entity';
import { Package } from '../packages/package.entity';

type TrackingEventInput = Partial<TrackingEvent> & {
  packageId?: number;
};

@Injectable()
export class TrackingEventsService {
  constructor(
    @InjectRepository(TrackingEvent)
    private readonly trackingRepository: Repository<TrackingEvent>,

    @InjectRepository(Package)
    private readonly packageRepository: Repository<Package>,
  ) {}

  async create(data: TrackingEventInput) {
    const { packageId, ...eventData } = data;

    const packageRecord = await this.packageRepository.findOne({
      where: { id: packageId },
    });

    if (!packageRecord) {
      throw new NotFoundException('Package not found');
    }

    const newEvent = this.trackingRepository.create({
      ...eventData,
      package: packageRecord,
    });

    return this.trackingRepository.save(newEvent);
  }

  findAll() {
    return this.trackingRepository.find({
      relations: { package: true },
    });
  }

  async findOne(id: number) {
    const event = await this.trackingRepository.findOne({
      where: { id },
      relations: { package: true },
    });

    if (!event) {
      throw new NotFoundException('Tracking event not found');
    }

    return event;
  }
}
