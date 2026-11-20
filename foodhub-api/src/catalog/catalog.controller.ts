// src/catalog/catalog.controller.ts
import { Controller, Get, Query } from '@nestjs/common';
import { CatalogService } from './catalog.service.js';

@Controller('v1/restaurants')
export class CatalogController {
  constructor(private readonly service: CatalogService) {}

  @Get()
  list(@Query('limit') limit = '20', @Query('offset') offset = '0') {
    const l = Number(limit), o = Number(offset);
    const all = this.service.findAll();
    return { data: all.slice(o, o + l), limit: l, offset: o, total: all.length };
  }
}