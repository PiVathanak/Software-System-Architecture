import { Injectable } from '@nestjs/common';
import { CatalogRepository } from './catalog.repository.js';

@Injectable()
export class CatalogService {
  constructor(private readonly repo: CatalogRepository) {}

  findAll() {
    return this.repo.findAll();
  }

  restaurantExists(id: number): boolean {
    return this.repo.findById(id) !== undefined;
  }
}