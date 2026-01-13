import { ApiProperty } from '@nestjs/swagger';

export class LeaderBoardDto {
  @ApiProperty({
    description: 'Место игрока в игре',
    example: 1,
  })
  place: number;

  @ApiProperty({
    description: 'Баланс игрока',
    example: 1,
  })
  cash: number;

  @ApiProperty({
    description: 'Имя игрока',
    example: 'John Doe',
  })
  name: string;
}
