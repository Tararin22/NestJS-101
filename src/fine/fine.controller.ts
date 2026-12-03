import { Controller, Get, Query, BadRequestException } from '@nestjs/common';
import { FineService } from './fine.service.js';

// รับคำขอที่ /v1/fine
@Controller({ path: 'fine', version: '1' })
export class FineController {
  // NestJS ส่ง Service เข้ามาให้ ใช้ได้เฉพาะในคลาสนี้ และเปลี่ยนค่าไม่ได้
  constructor(private readonly fineService: FineService) {}

  // ทำงานเมื่อมีคำขอแบบ GET
  @Get()
  find(@Query('days') days?: string, @Query('type') type?: string) {
    // ค่าจาก URL เป็นข้อความเสมอ จึงแปลงเป็นตัวเลขก่อน
    const num = Number(days);

    // ตรวจ days: ไม่ส่งมา / ไม่ใช่จำนวนเต็ม / ติดลบ ถือว่าผิด
    if (!days || !Number.isInteger(num) || num < 0) {
      throw new BadRequestException('days ต้องเป็นจำนวนเต็มตั้งแต่ 0 ขึ้นไป');
    }

    // ตรวจ type: ไม่ส่งมา หรือไม่อยู่ในตารางอัตราค่าปรับ ถือว่าผิด (ตอบ 400)
    if (!type || !this.fineService.isValidType(type)) {
      throw new BadRequestException('type ต้องเป็น general, reserve หรือ reference');
    }

    // ข้อมูลถูกต้องแล้ว ส่งให้ Service คำนวณ แล้วคืนผลเป็น JSON
    return this.fineService.calculate(num, type);
  }
}