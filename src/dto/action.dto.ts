import { ApiProperty } from '@nestjs/swagger';
import { ProfitsDto } from './profits.dto';
import { GameEventDto } from './game-event.dto';

export class ActionDto {
  @ApiProperty({
    description: 'Уникальный идентификатор действия',
    example: 'action_1',
  })
  id: string;

  @ApiProperty({
    description: 'Название действия',
    example: 'Product Action',
  })
  name: string;

  @ApiProperty({
    description: 'Описание действия',
    example: 'Product Action',
  })
  description: string;

  @ApiProperty({
    description: 'Стоимость действия',
    example: 0,
  })
  cost: number;

  @ApiProperty({
    description: 'Прибыли и влияние действия (опционально)',
    type: ProfitsDto,
    required: false,
  })
  profits: ProfitsDto;

  @ApiProperty({
    description: 'Список возможных событий для данного действия',
    type: [GameEventDto],
  })
  events: GameEventDto[];
}
