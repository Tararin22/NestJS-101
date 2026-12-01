import { Injectable } from '@nestjs/common';

@Injectable()
export class ConverterService {
  convert(value: number): number {
    return value * 5;
  }
}