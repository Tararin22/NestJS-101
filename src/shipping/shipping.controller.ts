import { Controller, Get, Query, BadRequestException } from '@nestjs/common';
import { ShippingService } from './shipping.service.js';

// รับคำขอที่ /v1/shipping
@Controller({ path: 'shipping', version: '1' })
export class ShippingController {
  // NestJS ส่ง Service เข้ามาให้ ใช้ได้เฉพาะในคลาสนี้ และเปลี่ยนค่าไม่ได้
  constructor(private readonly shippingService: ShippingService) {}

  // ทำงานเมื่อมีคำขอแบบ GET
  @Get()
  find(@Query('weight') weight?: string, @Query('zone') zone?: string) {
    // ค่าจาก URL เป็นข้อความเสมอ จึงแปลงเป็นตัวเลขก่อน
    const num = Number(weight);

    // ตรวจ weight: ไม่ส่งมา / ไม่ใช่ตัวเลข / ไม่มากกว่า 0 ถือว่าผิด
    if (!weight || !Number.isFinite(num) || num <= 0) {
      throw new BadRequestException('weight ต้องเป็นตัวเลขมากกว่า 0');
    }

    // ตรวจ zone: ไม่ส่งมา หรือไม่อยู่ในตารางค่าบริการพื้นที่ ถือว่าผิด (ตอบ 400)
    if (!zone || !this.shippingService.isValidZone(zone)) {
      throw new BadRequestException('zone ต้องเป็น bangkok, north หรือ south');
    }

    // ข้อมูลถูกต้องแล้ว ส่งให้ Service คำนวณ แล้วคืนผลเป็น JSON
    return this.shippingService.calculate(num, zone);
  }
}