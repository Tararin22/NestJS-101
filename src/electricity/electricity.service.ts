import { Injectable } from '@nestjs/common';

@Injectable()
export class ElectricityService {
  private readonly serviceCharges: Record<string, number> = {
    residential: 40,
    business: 90,
  };

  isValidType(type: string): boolean {
    return Object.hasOwn(this.serviceCharges, type);
  }

  calculate(units: number, type: string) {
    const energyCharge =
      Math.min(units, 150) * 3 + Math.max(0, units - 150) * 4;
    const serviceCharge = this.serviceCharges[type];
    const total = energyCharge + serviceCharge;
    return { units, type, energyCharge, serviceCharge, total };
  }
}