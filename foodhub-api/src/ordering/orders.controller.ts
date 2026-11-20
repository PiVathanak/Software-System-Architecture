import { Body, Controller, Get, Headers, HttpCode, Param, Patch, Post, Res } from '@nestjs/common';
import type { Response } from 'express';
import { ArrayNotEmpty, IsIn, IsInt, IsString } from 'class-validator';
import { OrdersService } from './orders.service.js';

export class UpdateOrderStatusDto {
  @IsIn(['PLACED', 'COOKING', 'DELIVERING', 'DELIVERED', 'CANCELLED'])
  status: string;
}

export class CreateOrderDto {
  @IsInt() restaurantId: number;
  @ArrayNotEmpty() @IsString({ each: true }) items: string[];
}
@Controller('v1/orders')
export class OrdersController {
  constructor(private readonly service: OrdersService) {}

  @Post()
  @HttpCode(201)
  async create(
    @Body() dto: CreateOrderDto,
    @Headers('idempotency-key') key: string | undefined,
    @Res({ passthrough: true }) res: Response,
  ) {
    const { order, created } = await this.service.place(dto.restaurantId, dto.items, key);
    if (!created) res.status(200); // same request again: return the first result
    return order;
  }

  @Get(':id')
  getOrder(@Param('id') id: string) {
    return this.service.get(id);
  }

  @Patch(':id')
  updateOrder(@Param('id') id: string, @Body() dto: UpdateOrderStatusDto) {
    return this.service.changeStatus(id, dto.status);
  }
}