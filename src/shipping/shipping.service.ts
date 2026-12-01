import { Injectable } from '@nestjs/common';

@Injectable()
export class ShippingService {
  private readonly zoneFees: Record<string, number> = {
    bangkok: 0,
    north: 10,
    south: 25,
  };

  isValidZone(zone: string): boolean {
    return Object.hasOwn(this.zoneFees, zone);
  }

  calculate(weight: number, zone: string) {
    // กิโลกรัมแรก 50 บาท ส่วนเกินปัดขึ้น กิโลกรัมละ 18 บาท
    const extraKg = Math.max(0, Math.ceil(weight - 1));
    const baseFee = 50 + extraKg * 18;
    const zoneFee = this.zoneFees[zone];
    return { weight, zone, baseFee, zoneFee, total: baseFee + zoneFee };
  }
}