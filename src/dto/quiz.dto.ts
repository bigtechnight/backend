import { ApiProperty } from '@nestjs/swagger';
import { UnitDto } from './unit.dto';

export class QuizDto {
  @ApiProperty({
    description: 'Уникальный идентификатор викторины',
    example: 'quiz_1',
  })
  id: string;

  @ApiProperty({
    description: 'Название категории викторины',
    example: 'Frontend',
  })
  name: string;

  @ApiProperty({
    description: 'Описание категории викторины',
    example: '2 из 3х',
  })
  description: string;

  @ApiProperty({
    description: 'Тема викторины',
    example: 'black',
  })
  theme: string;

  @ApiProperty({
    description: 'Список юнитов/технологий в данной категории',
    type: [UnitDto],
  })
  units: UnitDto[];
}
