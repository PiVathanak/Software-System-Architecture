// src/health.controller.ts (add it to AppModule's controllers)
import { Controller, Get } from '@nestjs/common';
import { hostname } from 'node:os';
 
@Controller()
export class HealthController {
  @Get('whoami')
  whoami() {
    return { instance: hostname() };
  }
}
