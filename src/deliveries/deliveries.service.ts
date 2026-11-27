import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Delivery } from './delivery.entity';

@Injectable()
export class DeliveriesService {
  constructor(
    @InjectRepository(Delivery)
    private readonly deliveryRepository: Repository<Delivery>,
  ) {}

  async create(data: Partial<Delivery>) {
    const newDelivery = this.deliveryRepository.create(data);
    return this.deliveryRepository.save(newDelivery);
  }

  findAll() {
    return this.deliveryRepository.find();
  }

  async findOne(id: number) {
    const delivery = await this.deliveryRepository.findOne({
      where: { id },
    });

    if (!delivery) {
      throw new NotFoundException('Delivery not found');
    }

    return delivery;
  }

  async update(id: number, data: Partial<Delivery>) {
    const delivery = await this.findOne(id);
    Object.assign(delivery, data);
    return this.deliveryRepository.save(delivery);
  }

  async remove(id: number) {
    const delivery = await this.findOne(id);
    await this.deliveryRepository.remove(delivery);

    return { message: 'Delivery deleted successfully' };
  }
}