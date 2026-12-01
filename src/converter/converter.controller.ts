import { Controller, Get, Query, BadRequestException } from '@nestjs/common';
import { ConverterService } from './converter.service.js';

@Controller('converter')
export class ConverterController {
  constructor(private readonly converterService: ConverterService) {}

  @Get()
  convert(@Query('value') value?: string) {
    const num = Number(value);

    if (value === undefined || value === '' || Number.isNaN(num)) {
      throw new BadRequestException('value ต้องเป็นตัวเลข');
    }

    return { value: num, result: this.converterService.convert(num) };
  }
}