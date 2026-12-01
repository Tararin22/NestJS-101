import { Controller, Get, Query, BadRequestException } from '@nestjs/common';
import { FineService } from './fine.service.js';

@Controller('fine')
export class FineController {
  constructor(private readonly fineService: FineService) {}

  @Get()
  find(@Query('days') days?: string, @Query('type') type?: string) {
    const num = Number(days);

    if (!days || !Number.isInteger(num) || num < 0) {
      throw new BadRequestException('days ต้องเป็นจำนวนเต็มตั้งแต่ 0 ขึ้นไป');
    }
    if (!type || !this.fineService.isValidType(type)) {
      throw new BadRequestException('type ต้องเป็น general, reserve หรือ reference');
    }

    return this.fineService.calculate(num, type);
  }
}