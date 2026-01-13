import { ApiProperty } from '@nestjs/swagger';
import { RoundDto } from './round.dto';

export class GameDto {
  @ApiProperty({
    description: 'Начальный баланс игры',
    example: 100_000,
  })
  statCash: number;

  @ApiProperty({
    description: 'Начальный долг игры',
    example: 0,
  })
  statTechDebt: number;

  @ApiProperty({
    description: 'Начальная скорость разработки игры',
    example: 0,
  })
  statDevelopingSpeed: number;

  @ApiProperty({
    description: 'Список раундов в игре',
    type: [RoundDto],
  })
  rounds: RoundDto[];
}
