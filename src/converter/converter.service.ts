import { Injectable } from '@nestjs/common';

// ป้ายบอก NestJS ว่าคลาสนี้เป็น Service ที่ส่งไปใช้ใน Controller ได้
@Injectable()
export class ConverterService {
  // กฎการคำนวณของตัวอย่างนี้ คือ คูณด้วย 5
  convert(value: number): number {
    return value * 5;
  }
}