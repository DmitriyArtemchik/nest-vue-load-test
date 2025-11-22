import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Item } from './entities/item.entity';

@Injectable()
export class ItemsService {
  constructor(
    @InjectRepository(Item)
    private itemsRepository: Repository<Item>,
  ) {}

  async findItems(limit: number = 20, offset: number = 0) {
    return await this.itemsRepository.find({
      skip: offset,
      take: limit,
      order: { id: 'ASC' },
    });
  }

  async count() {
    return await this.itemsRepository.count();
  }
}