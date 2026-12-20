import { Controller, Get, Param, ParseIntPipe, Put, Body } from '@nestjs/common';
import { Redis } from 'ioredis';
import { MenuService, type MenuItem } from './menu.service.js';

const redis = new Redis(process.env.REDIS_URL ?? 'redis://localhost:6379');

@Controller('v1/restaurants/:rid/menu')
export class MenuController {
  constructor(private readonly menus: MenuService) {}

  @Get()
  async get(@Param('rid', ParseIntPipe) rid: number): Promise<MenuItem[]> {
    const key = `menu:${rid}`;
    const cached = await redis.get(key);
    if (cached) return JSON.parse(cached) as MenuItem[];

    const lockKey = `lock:${key}`;
    const gotLock = await redis.set(lockKey, '1', 'EX', 5, 'NX');
    if (gotLock === 'OK') {
      try {
        console.log('cache miss', rid);
        const menu = await this.menus.loadMenuFromDb(rid);
        await redis.set(key, JSON.stringify(menu), 'EX', 5);
        return menu;
      } finally {
        await redis.del(lockKey);
      }
    }

      // Another request is rebuilding the cache — wait 50 ms and retry
      await new Promise((r) => setTimeout(r, 50));
      return this.get(rid);
    }
  @Put()
  async updateMenu(
    @Param('rid', ParseIntPipe) rid: number,
    @Body() body: { item: string; priceCents: number },
  ) {
    await this.menus.updatePrice(rid, body.item, body.priceCents);
    await redis.del(`menu:${rid}`);
    return { ok: true };
  }
}
