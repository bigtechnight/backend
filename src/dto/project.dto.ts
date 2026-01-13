import { ApiProperty } from '@nestjs/swagger';
import { ProfitsDto } from './profits.dto';
import { GameEventDto } from './game-event.dto';

export class ProjectDto {
  @ApiProperty({
    description: 'Уникальный идентификатор проекта',
    example: 'project_1',
  })
  id: string;

  @ApiProperty({
    description: 'Название проекта',
    example: 'Product Project',
  })
  name: string;

  @ApiProperty({
    description: 'Описание проекта',
    example: 'Product Project',
  })
  description: string;

  @ApiProperty({
    description: 'Тип проекта',
    example: 'product',
    enum: ['product', 'marketing', 'techDebt'],
  })
  type: string;

  @ApiProperty({
    description: 'Стоимость проекта',
    example: 0,
  })
  cost: number;

  @ApiProperty({
    description: 'Прибыли и влияние проекта (опционально)',
    type: ProfitsDto,
    required: false,
  })
  profits?: ProfitsDto;

  @ApiProperty({
    description: 'Список возможных событий для данного проекта',
    type: [GameEventDto],
  })
  events: GameEventDto[];
}
