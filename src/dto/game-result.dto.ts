import { ApiProperty } from '@nestjs/swagger';

export class GameResultDto {
  @ApiProperty({
    description: 'Текущий баланс игрока',
    example: 1000,
  })
  cash: number;

  @ApiProperty({
    description: 'Текущий баланс игрока',
    example: 1000,
  })
  techDebt: number;

  @ApiProperty({
    description: 'Текущий баланс игрока',
    example: 1000,
  })
  developingSpeed: number;

  @ApiProperty({
    description: 'Место игрока в игре',
    example: 1,
  })
  userPlace: number;

  @ApiProperty({
    description: 'Имя игрока',
    example: 'John Doe',
  })
  userName: string;
}
