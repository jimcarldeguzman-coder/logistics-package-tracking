import { Test, TestingModule } from '@nestjs/testing';
import { TrackingEventsController } from './tracking-events.controller';

describe('TrackingEventsController', () => {
  let controller: TrackingEventsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [TrackingEventsController],
    }).compile();

    controller = module.get<TrackingEventsController>(TrackingEventsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
