import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { CurrentBalanceDto } from './select-result.dto';

export enum ScreenType {
  QUIZ = 'quiz',
  PROJECTS = 'projects',
  ACTIONS = 'actions',
  RESULT = 'result',
}

export class CurrentGameStateDto {
  @ApiProperty({
    description: 'ID текущего раунда',
    example: 'round_web_backend',
  })
  currentRoundId: string;

  @ApiProperty({
    type: CurrentBalanceDto,
    description: 'Текущий баланс игрока',
  })
  currentBalance: CurrentBalanceDto;

  @ApiProperty({
    description: 'Тип текущего экрана',
    enum: ScreenType,
    enumName: 'ScreenType',
    example: ScreenType.QUIZ,
  })
  screenType: ScreenType;

  @ApiPropertyOptional({
    description: 'Выбранные действия',
    type: [String],
    example: ['action_1', 'action_2'],
  })
  selectedActionIds: string[];

  @ApiPropertyOptional({
    description: 'Выбранные проекты',
    type: [String],
    example: ['project_1', 'project_2'],
  })
  selectedProjectIds: string[];

  @ApiPropertyOptional({
    description: 'Текущий квиз',
    example: 'quiz_web_backend',
  })
  quizId?: string;

  @ApiPropertyOptional({
    description: 'Игра закончена',
    example: true,
  })
  isFinished?: boolean;
}
