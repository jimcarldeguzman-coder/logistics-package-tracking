import {
  Injectable,
  NotFoundException,
  ConflictException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { User } from './user.entity';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async create(data: Partial<User>) {
    if (!data.password) {
      throw new BadRequestException('Password is required');
    }

    const existing = await this.userRepository.findOne({
      where: { email: data.email },
    });

    if (existing) {
      throw new ConflictException('Email already exists');
    }

    const hashedPassword: string = await bcrypt.hash(
      data.password,
      10,
    );

    const newUser = this.userRepository.create({
      fullName: data.fullName,
      email: data.email,
      password: hashedPassword,
      role: data.role,
    });

    const savedUser = await this.userRepository.save(newUser);

    const { password, ...result } = savedUser;
    return result;
  }

  findAll() {
    return this.userRepository.find();
  }

  async findOne(id: number) {
    const user = await this.userRepository.findOne({
      where: { id },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    return user;
  }

  async update(id: number, data: Partial<User>) {
    const user = await this.findOne(id);

    const updateData: Partial<User> = { ...data };

    if (updateData.password) {
      const hashedPassword: string = await bcrypt.hash(
        updateData.password,
        10,
      );

      updateData.password = hashedPassword;
    }

    Object.assign(user, updateData);

    const updatedUser = await this.userRepository.save(user);

    const { password, ...result } = updatedUser;
    return result;
  }

  async remove(id: number) {
    const user = await this.findOne(id);
    await this.userRepository.remove(user);

    return { message: 'User deleted successfully' };
  }
}