
import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Address } from './address.entity';
import { User } from '../users/user.entity';

type AddressInput = Partial<Address> & {
  userId?: number;
};

@Injectable()
export class AddressesService {
  constructor(
    @InjectRepository(Address)
    private readonly addressRepository: Repository<Address>,

    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async create(data: AddressInput) {
    const { userId, ...addressData } = data;

    const user = await this.userRepository.findOne({
      where: { id: userId },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    const newAddress = this.addressRepository.create({
      ...addressData,
      user,
    });

    return this.addressRepository.save(newAddress);
  }

  findAll() {
    return this.addressRepository.find({
      relations: { user: true },
    });
  }

  async findOne(id: number) {
    const address = await this.addressRepository.findOne({
      where: { id },
      relations: { user: true },
    });

    if (!address) {
      throw new NotFoundException('Address not found');
    }

    return address;
  }

  async update(id: number, data: AddressInput) {
    const address = await this.findOne(id);
    const { userId, ...addressData } = data;

    Object.assign(address, addressData);

    if (userId !== undefined) {
      const user = await this.userRepository.findOne({
        where: { id: userId },
      });

      if (!user) {
        throw new NotFoundException('User not found');
      }

      address.user = user;
    }

    return this.addressRepository.save(address);
  }

  async remove(id: number) {
    const address = await this.findOne(id);
    await this.addressRepository.remove(address);

    return { message: 'Address deleted successfully' };
  }
}
