import { Test, TestingModule } from '@nestjs/testing';
import { TrackingEventsService } from './tracking-events.service';

describe('TrackingEventsService', () => {
  let service: TrackingEventsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [TrackingEventsService],
    }).compile();

    service = module.get<TrackingEventsService>(TrackingEventsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
