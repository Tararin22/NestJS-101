import { Injectable } from '@nestjs/common';

// ป้ายบอก NestJS ว่าคลาสนี้เป็น Service ที่ส่งไปใช้ใน Controller ได้
@Injectable()
export class ElectricityService {
  // ตารางค่าบริการรายเดือนของแต่ละประเภท (บาท)
  private readonly serviceCharges: Record<string, number> = {
    residential: 40,
    business: 90,
  };

  // ตรวจว่าประเภทที่ส่งมามีอยู่ในตารางหรือไม่ (true = ใช้ได้)
  isValidType(type: string): boolean {
    return Object.hasOwn(this.serviceCharges, type);
  }

  calculate(units: number, type: string) {
    // ค่าพลังงานแบบขั้นบันได
    // 150 หน่วยแรก หน่วยละ 3 บาท + ส่วนที่เกิน 150 หน่วยละ 4 บาท
    const energyCharge =
      Math.min(units, 150) * 3 + Math.max(0, units - 150) * 4;

    // ค่าบริการรายเดือนตามประเภท
    const serviceCharge = this.serviceCharges[type];

    // ยอดรวม = ค่าพลังงาน + ค่าบริการ
    const total = energyCharge + serviceCharge;

    return { units, type, energyCharge, serviceCharge, total };
  }
}