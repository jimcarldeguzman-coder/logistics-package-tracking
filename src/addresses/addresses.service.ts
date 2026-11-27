import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Address } from './address.entity';

@Injectable()
export class AddressesService {
  constructor(
    @InjectRepository(Address)
    private readonly addressRepository: Repository<Address>,
  ) {}

  create(data: Partial<Address>) {
    const newAddress = this.addressRepository.create(data);
    return this.addressRepository.save(newAddress);
  }

  findAll() {
    return this.addressRepository.find();
  }

  async findOne(id: number) {
    const address = await this.addressRepository.findOne({
      where: { id },
    });

    if (!address) {
      throw new NotFoundException('Address not found');
    }

    return address;
  }

  async update(id: number, data: Partial<Address>) {
    const address = await this.findOne(id);
    Object.assign(address, data);
    return this.addressRepository.save(address);
  }

  async remove(id: number) {
    const address = await this.findOne(id);
    await this.addressRepository.remove(address);

    return { message: 'Address deleted successfully' };
  }
}