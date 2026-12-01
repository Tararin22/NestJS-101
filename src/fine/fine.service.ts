import { Injectable } from '@nestjs/common';

@Injectable()
export class FineService {
  private readonly rates: Record<string, number> = {
    general: 5,
    reserve: 20,
    reference: 50,
  };

  isValidType(type: string): boolean {
    return Object.hasOwn(this.rates, type);
  }

  calculate(days: number, type: string) {
    const chargeableDays = Math.max(0, days - 3);
    const rate = this.rates[type];
    const total = Math.min(chargeableDays * rate, 500);
    return { days, type, chargeableDays, rate, total };
  }
}