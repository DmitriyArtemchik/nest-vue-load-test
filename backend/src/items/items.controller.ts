import { Controller, Get, Query } from '@nestjs/common';
import { ItemsService } from './items.service';
import { GetItemsDto } from './dto/get-items.dto';
import { UseInterceptors } from '@nestjs/common';
import { CacheInterceptor } from '@nestjs/cache-manager';

@Controller('items')
export class ItemsController {
  constructor(private readonly itemsService: ItemsService) {}
  @UseInterceptors(CacheInterceptor)
  @Get()
  async getItems(@Query() query: GetItemsDto) {
    const { limit, offset } = query;
    const items = await this.itemsService.findItems(limit, offset);
    return { items, limit, offset };
  }
}