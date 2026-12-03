import { Injectable } from '@nestjs/common';

// ป้ายบอก NestJS ว่าคลาสนี้เป็น Service ที่ส่งไปใช้ใน Controller ได้
@Injectable()
export class ShippingService {
  // ตารางค่าบริการเพิ่มตามพื้นที่ (บาท)
  private readonly zoneFees: Record<string, number> = {
    bangkok: 0,
    north: 10,
    south: 25,
  };

  // ตรวจว่าพื้นที่ที่ส่งมามีอยู่ในตารางหรือไม่ (true = ใช้ได้)
  isValidZone(zone: string): boolean {
    return Object.hasOwn(this.zoneFees, zone);
  }

  calculate(weight: number, zone: string) {
    // กิโลกรัมแรกคิด 50 บาท ส่วนที่เกินปัดขึ้นเป็นกิโลกรัม (ไม่ให้ติดลบ)
    const extraKg = Math.max(0, Math.ceil(weight - 1));

    // ค่าขนส่งพื้นฐาน = 50 + ส่วนเกิน x 18 บาท
    const baseFee = 50 + extraKg * 18;

    // ค่าบริการเพิ่มตามพื้นที่
    const zoneFee = this.zoneFees[zone];

    // ยอดรวม = ค่าขนส่งพื้นฐาน + ค่าพื้นที่
    return { weight, zone, baseFee, zoneFee, total: baseFee + zoneFee };
  }
}