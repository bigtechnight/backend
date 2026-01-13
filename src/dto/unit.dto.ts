import { ApiProperty } from '@nestjs/swagger';
import { ProfitsDto } from './profits.dto';
import { GameEventDto } from './game-event.dto';

export class UnitDto {
  @ApiProperty({
    description: 'Уникальный идентификатор юнита',
    example: 'unit_1',
  })
  id: string;

  @ApiProperty({
    description: 'Название юнита/технологии',
    example: 'React',
  })
  name: string;

  @ApiProperty({
    description: 'Стоимость приобретения юнита',
    example: 100000,
  })
  cost: number;

  @ApiProperty({
    description: 'Прибыли и влияние юнита на различные метрики',
    type: ProfitsDto,
  })
  profits: ProfitsDto;

  @ApiProperty({
    description: 'Описание юнита',
    example: 'React is a JavaScript library for building user interfaces.',
  })
  description: string;

  @ApiProperty({
    description: 'Ссылка на иконку юнита',
    example: 'https://example.com/icon.png',
  })
  icon?: string;

  @ApiProperty({
    description: 'Список возможных событий для данного юнита',
    type: [GameEventDto],
  })
  events: GameEventDto[];
}
