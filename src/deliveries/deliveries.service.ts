
import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Delivery } from './delivery.entity';
import { Package } from '../packages/package.entity';
import { User } from '../users/user.entity';

type DeliveryInput = Partial<Delivery> & {
  packageId?: number;
  courierId?: number | null;
};

@Injectable()
export class DeliveriesService {
  constructor(
    @InjectRepository(Delivery)
    private readonly deliveryRepository: Repository<Delivery>,

    @InjectRepository(Package)
    private readonly packageRepository: Repository<Package>,

    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  private async findCourier(courierId: number) {
    const courier = await this.userRepository.findOne({
      where: { id: courierId },
    });

    if (!courier) {
      throw new NotFoundException('Courier user not found');
    }

    if (courier.role !== 'courier') {
      throw new BadRequestException('User must have courier role');
    }

    return courier;
  }

  async create(data: DeliveryInput) {
    const { packageId, courierId, ...deliveryData } = data;

    const packageRecord = await this.packageRepository.findOne({
      where: { id: packageId },
    });

    if (!packageRecord) {
      throw new NotFoundException('Package not found');
    }

    const courier =
      courierId != null ? await this.findCourier(courierId) : null;

    const newDelivery = this.deliveryRepository.create({
      ...deliveryData,
      package: packageRecord,
      courier,
    });

    return this.deliveryRepository.save(newDelivery);
  }

  findAll() {
    return this.deliveryRepository.find({
      relations: {
        package: true,
        courier: true,
      },
    });
  }

  async findOne(id: number) {
    const delivery = await this.deliveryRepository.findOne({
      where: { id },
      relations: {
        package: true,
        courier: true,
      },
    });

    if (!delivery) {
      throw new NotFoundException('Delivery not found');
    }

    return delivery;
  }

  async update(id: number, data: DeliveryInput) {
    const delivery = await this.findOne(id);
    const { packageId, courierId, ...deliveryData } = data;

    if (packageId !== undefined) {
      const packageRecord = await this.packageRepository.findOne({
        where: { id: packageId },
      });

      if (!packageRecord) {
        throw new NotFoundException('Package not found');
      }

      delivery.package = packageRecord;
    }

    if (courierId !== undefined) {
      delivery.courier =
        courierId === null ? null : await this.findCourier(courierId);
    }

    Object.assign(delivery, deliveryData);

    return this.deliveryRepository.save(delivery);
  }

  async remove(id: number) {
    const delivery = await this.findOne(id);
    await this.deliveryRepository.remove(delivery);

    return { message: 'Delivery deleted successfully' };
  }
}
