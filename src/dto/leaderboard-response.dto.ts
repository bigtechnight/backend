import { ApiProperty } from '@nestjs/swagger';
import { LeaderBoardDto } from './leader-board.dto';

export class LeaderboardResponseDto {
  @ApiProperty({
    description: 'Список игроков на текущей странице',
    type: [LeaderBoardDto],
  })
  players: LeaderBoardDto[];

  @ApiProperty({
    description: 'Общее количество завершивших игру игроков',
    example: 150,
  })
  totalPlayers: number;

  @ApiProperty({
    description: 'Общее количество страниц',
    example: 15,
  })
  totalPages: number;

  @ApiProperty({
    description: 'Текущая страница',
    example: 1,
  })
  currentPage: number;

  @ApiProperty({
    description: 'Количество записей на странице',
    example: 10,
  })
  pageSize: number;

  @ApiProperty({
    description: 'Есть ли следующая страница',
    example: true,
  })
  hasNextPage: boolean;

  @ApiProperty({
    description: 'Есть ли предыдущая страница',
    example: false,
  })
  hasPreviousPage: boolean;
}
