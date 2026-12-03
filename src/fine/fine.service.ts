import { Injectable } from '@nestjs/common';

// ป้ายบอก NestJS ว่าคลาสนี้เป็น Service ที่ส่งไปใช้ใน Controller ได้
@Injectable()
export class FineService {
  // ตารางอัตราค่าปรับต่อวันของแต่ละประเภท (บาท)
  private readonly rates: Record<string, number> = {
    general: 5,
    reserve: 20,
    reference: 50,
  };

  // ตรวจว่าประเภทที่ส่งมามีอยู่ในตารางหรือไม่ (true = ใช้ได้)
  isValidType(type: string): boolean {
    return Object.hasOwn(this.rates, type);
  }

  calculate(days: number, type: string) {
    // ผ่อนผัน 3 วันแรก เหลือกี่วันที่ต้องคิดค่าปรับ (ไม่ให้ติดลบ)
    const chargeableDays = Math.max(0, days - 3);

    // อัตราค่าปรับต่อวันตามประเภท
    const rate = this.rates[type];

    // ค่าปรับ = จำนวนวัน x อัตรา แต่ไม่เกิน 500 บาทต่อรายการ
    const total = Math.min(chargeableDays * rate, 500);

    return { days, type, chargeableDays, rate, total };
  }
}