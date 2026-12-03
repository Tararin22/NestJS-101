import { Controller, Get, Query, BadRequestException } from '@nestjs/common';
import { ConverterService } from './converter.service.js';

// รับคำขอที่ /v1/converter
@Controller({ path: 'converter', version: '1' })
export class ConverterController {
  // NestJS ส่ง Service เข้ามาให้ ใช้ได้เฉพาะในคลาสนี้ และเปลี่ยนค่าไม่ได้
  constructor(private readonly converterService: ConverterService) {}

  // ทำงานเมื่อมีคำขอแบบ GET
  @Get()
  convert(@Query('value') value?: string) {
    // 1 ค่าจากส่วนสอบถามเป็นข้อความเสมอ จึงแปลงเป็นตัวเลขก่อน
    const num = Number(value);

    // 2 ตรวจความถูกต้อง: ไม่ส่งมา / ค่าว่าง / ไม่ใช่ตัวเลข ถือว่าผิด (ตอบ 400)
    if (value === undefined || value === '' || Number.isNaN(num)) {
      throw new BadRequestException('value ต้องเป็นตัวเลข');
    }

    // 3 ส่งค่าที่ตรวจแล้วให้ Service คำนวณ แล้วคืนผลเป็น JSON
    return { value: num, result: this.converterService.convert(num) };
  }
}