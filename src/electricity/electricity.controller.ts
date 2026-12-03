import { Controller, Get, Query, BadRequestException } from '@nestjs/common';
import { ElectricityService } from './electricity.service.js';

// รับคำขอที่ /v1/electricity
@Controller({ path: 'electricity', version: '1' })
export class ElectricityController {
  // NestJS ส่ง Service เข้ามาให้ ใช้ได้เฉพาะในคลาสนี้ และเปลี่ยนค่าไม่ได้
  constructor(private readonly electricityService: ElectricityService) {}

  // ทำงานเมื่อมีคำขอแบบ GET
  @Get()
  find(@Query('units') units?: string, @Query('type') type?: string) {
    // ค่าจาก URL เป็นข้อความเสมอ จึงแปลงเป็นตัวเลขก่อน
    const num = Number(units);

    // ตรวจ units: ไม่ส่งมา / ไม่ใช่จำนวนเต็ม / ติดลบ ถือว่าผิด
    if (!units || !Number.isInteger(num) || num < 0) {
      throw new BadRequestException('units ต้องเป็นจำนวนเต็มตั้งแต่ 0 ขึ้นไป');
    }

    // ตรวจ type: ไม่ส่งมา หรือไม่อยู่ในตารางค่าบริการ ถือว่าผิด (ตอบ 400)
    if (!type || !this.electricityService.isValidType(type)) {
      throw new BadRequestException('type ต้องเป็น residential หรือ business');
    }

    // ข้อมูลถูกต้องแล้ว ส่งให้ Service คำนวณ แล้วคืนผลเป็น JSON
    return this.electricityService.calculate(num, type);
  }
}