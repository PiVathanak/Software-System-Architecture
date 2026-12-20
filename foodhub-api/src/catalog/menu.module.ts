import { Module } from '@nestjs/common';
import { CatalogController } from './catalog.controller.js';
import { MenuController } from './menu.controller.js';
import { MenuService } from './menu.service.js';

@Module({
  controllers: [CatalogController, MenuController],
  providers: [MenuService],
  exports: [MenuService],
})
export class CatalogModule {}