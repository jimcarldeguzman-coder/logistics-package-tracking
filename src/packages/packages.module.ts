import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PackagesService } from './packages.service';
import { PackagesController } from './packages.controller';
import { Package } from './package.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Package])],
  providers: [PackagesService],
  controllers: [PackagesController],
})
export class PackagesModule {}