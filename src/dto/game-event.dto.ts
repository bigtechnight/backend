import { ApiProperty } from '@nestjs/swagger';
import { ProfitsDto } from './profits.dto';
import { EventType } from '../types/event-type.enum';

export class GameEventDto {
  @ApiProperty({
    description: 'Уникальный идентификатор события',
    example: 'event_1',
  })
  id: string;

  @ApiProperty({
    description: 'Тип события',
    enumName: 'EventType',
    enum: EventType,
    example: EventType.BAD,
  })
  type: EventType;

  @ApiProperty({
    description: 'Описание события',
    example: 'You lost 100000',
  })
  description: string;

  @ApiProperty({
    description: 'Прибыли и влияние проекта (опционально)',
    type: ProfitsDto,
    required: false,
  })
  profits: ProfitsDto;
}
