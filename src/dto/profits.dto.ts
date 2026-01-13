import { ApiProperty } from '@nestjs/swagger';

export class ProfitsDto {
  @ApiProperty({
    description: 'Влияние на скорость разработки',
    example: 1,
  })
  speed: number;

  @ApiProperty({
    description: 'Влияние на технический долг',
    example: 1,
  })
  techDebt: number;

  @ApiProperty({
    description: 'Влияние на зарплату/бюджет',
    example: 0,
  })
  cash: number;
}
