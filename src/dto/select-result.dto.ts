import { ApiProperty } from '@nestjs/swagger';
import { GameEventDto } from './game-event.dto';

export class CurrentRoundStatsDto {
  @ApiProperty({
    description: 'Заработанные деньги в текущем раунде',
    example: 150000,
  })
  earned_cash: number;

  @ApiProperty({
    description: 'Накопленный технический долг в текущем раунде',
    example: 5,
  })
  earned_techDebt: number;

  @ApiProperty({
    description: 'Накопленная скорость разработки в текущем раунде',
    example: 3,
  })
  earned_developingSpeed: number;

  @ApiProperty({
    description: 'Начальный баланс в текущем раунде',
    example: 150000,
  })
  start_cash: number;

  @ApiProperty({
    description: 'Начальный технический долг в текущем раунде',
    example: 5,
  })
  start_techDebt: number;

  @ApiProperty({
    description: 'Начальная скорость разработки в текущем раунде',
    example: 3,
  })
  start_developingSpeed: number;
}

export class CurrentBalanceDto {
  @ApiProperty({
    description: 'Текущий баланс игрока',
    example: 150000,
  })
  cash: number;

  @ApiProperty({
    description: 'Скорость разработки в текущем балансе',
    example: 3,
  })
  developingSpeed: number;

  @ApiProperty({
    description: 'Технический долг в текущем балансе',
    example: 5,
  })
  techDebt: number;
}

export class AllChoicesDto {
  @ApiProperty({
    description: 'Выбранные юниты',
    example: ['unit_web_backend', 'unit_web_frontend'],
  })
  units: string[];

  @ApiProperty({
    description: 'Выбранные проекты',
    example: ['project_web_backend', 'project_web_frontend'],
  })
  projects: string[];

  @ApiProperty({
    description: 'Выбранные действия',
    example: ['action_web_backend', 'action_web_frontend'],
  })
  actions: string[];
}

export class SelectResultDto {
  @ApiProperty({
    description: 'ID следующего квиза, если есть',
    example: 'quiz_web_backend',
    required: false,
  })
  nextQuiz: string | null;

  @ApiProperty({
    description: 'Нужно ли выбрать больше проектов в текущем раунде',
    example: true,
  })
  needMoreProjects: boolean;

  @ApiProperty({
    description: 'Выбранные юниты и проекты',
    type: AllChoicesDto,
  })
  allChoices: AllChoicesDto;

  @ApiProperty({
    description: 'ID следующего раунда, если текущий завершен',
    example: 'round_mobile_app',
    required: false,
  })
  nextRound: string | null;

  @ApiProperty({
    description: 'Случайное событие, если есть',
    type: GameEventDto,
    required: false,
  })
  event: GameEventDto | null;

  @ApiProperty({
    description: 'Игра завершена',
    example: false,
  })
  finished: boolean;

  @ApiProperty({
    description: 'Статистика текущего раунда',
    type: CurrentRoundStatsDto,
  })
  currentRound: CurrentRoundStatsDto;

  @ApiProperty({
    description: 'Текущий баланс игрока',
    type: CurrentBalanceDto,
  })
  currentBalance: CurrentBalanceDto;
}
