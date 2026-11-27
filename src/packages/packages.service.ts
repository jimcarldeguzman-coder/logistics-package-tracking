import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Package } from './package.entity';

@Injectable()
export class PackagesService {
  constructor(
    @InjectRepository(Package)
    private readonly packageRepository: Repository<Package>,
  ) {}

  async create(data: Partial<Package>) {
    const existing = await this.packageRepository.findOne({
      where: { trackingNumber: data.trackingNumber },
    });

    if (existing) {
      throw new ConflictException('Tracking number already exists');
    }

    const newPackage = this.packageRepository.create(data);
    return this.packageRepository.save(newPackage);
  }

  findAll() {
    return this.packageRepository.find();
  }

  async findOne(id: number) {
    const found = await this.packageRepository.findOne({ where: { id } });

    if (!found) {
      throw new NotFoundException('Package not found');
    }

    return found;
  }

  async update(id: number, data: Partial<Package>) {
    const found = await this.findOne(id);
    Object.assign(found, data);
    return this.packageRepository.save(found);
  }

  async remove(id: number) {
    const found = await this.findOne(id);
    await this.packageRepository.remove(found);
    return { message: 'Package deleted successfully' };
  }
}
