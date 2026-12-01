import { Controller, Get, Query, BadRequestException } from '@nestjs/common';
import { ShippingService } from './shipping.service.js';

@Controller('shipping')
export class ShippingController {
  constructor(private readonly shippingService: ShippingService) {}

  @Get()
  find(@Query('weight') weight?: string, @Query('zone') zone?: string) {
    const num = Number(weight);

    if (!weight || !Number.isFinite(num) || num <= 0) {
      throw new BadRequestException('weight ต้องเป็นตัวเลขมากกว่า 0');
    }
    if (!zone || !this.shippingService.isValidZone(zone)) {
      throw new BadRequestException('zone ต้องเป็น bangkok, north หรือ south');
    }

    return this.shippingService.calculate(num, zone);
  }
}