import { ApiProperty } from '@nestjs/swagger';
import { QuizDto } from './quiz.dto';
import { ProjectDto } from './project.dto';
import { ActionDto } from '@/dto/action.dto';

export class RoundDto {
  @ApiProperty({
    description: 'Уникальный идентификатор раунда',
    example: 'round_1',
  })
  id: string;

  @ApiProperty({
    description: 'Название раунда',
    example: 'Web App',
  })
  name: string;

  @ApiProperty({
    description: 'Список викторин в раунде',
    type: [QuizDto],
  })
  quiz: QuizDto[];

  @ApiProperty({
    description: 'Список проектов в раунде',
    type: [ProjectDto],
  })
  projects: ProjectDto[];

  @ApiProperty({
    description: 'Список действий в раунде',
    type: [ActionDto],
  })
  actions: ActionDto[];
}
