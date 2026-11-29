
import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Package } from './package.entity';
import { User } from '../users/user.entity';

type PackageInput = Partial<Package> & {
  senderId?: number;
};

@Injectable()
export class PackagesService {
  constructor(
    @InjectRepository(Package)
    private readonly packageRepository: Repository<Package>,

    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async create(data: PackageInput) {
    const { senderId, ...packageData } = data;

    const existing = await this.packageRepository.findOne({
      where: { trackingNumber: data.trackingNumber },
    });

    if (existing) {
      throw new ConflictException('Tracking number already exists');
    }

    const sender = await this.userRepository.findOne({
      where: { id: senderId },
    });

    if (!sender) {
      throw new NotFoundException('Sender user not found');
    }

    const newPackage = this.packageRepository.create({
      ...packageData,
      sender,
    });

    return this.packageRepository.save(newPackage);
  }

  findAll() {
    return this.packageRepository.find({
      relations: { sender: true },
    });
  }

  async findOne(id: number) {
    const found = await this.packageRepository.findOne({
      where: { id },
      relations: { sender: true },
    });

    if (!found) {
      throw new NotFoundException('Package not found');
    }

    return found;
  }

  async update(id: number, data: PackageInput) {
    const found = await this.findOne(id);
    const { senderId, ...packageData } = data;

    Object.assign(found, packageData);

    if (senderId !== undefined) {
      const sender = await this.userRepository.findOne({
        where: { id: senderId },
      });

      if (!sender) {
        throw new NotFoundException('Sender user not found');
      }

      found.sender = sender;
    }

    return this.packageRepository.save(found);
  }

  async remove(id: number) {
    const found = await this.findOne(id);
    await this.packageRepository.remove(found);
    return { message: 'Package deleted successfully' };
  }
}
