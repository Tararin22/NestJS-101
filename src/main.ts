import { NestFactory } from '@nestjs/core';
import { VersioningType } from '@nestjs/common';
import { AppModule } from './app.module.js';

async function bootstrap() {
  // สร้างแอปพลิเคชัน NestJS จากโมดูลหลัก
  const app = await NestFactory.create(AppModule);

  // เปิดใช้เวอร์ชันของ API แบบใส่ในเส้นทาง เช่น /v1/electricity
  app.enableVersioning({ type: VersioningType.URI });

  // เปิดรับคำขอที่พอร์ต 3000 (หรือตามค่า PORT ถ้ากำหนดไว้)
  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();