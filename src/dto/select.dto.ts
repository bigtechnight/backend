import { ApiProperty } from '@nestjs/swagger';

export class SelectDto {
  @ApiProperty({
    description: 'Уникальный идентификатор юнита, который выбирается',
    example: 'unit_1',
    required: false,
  })
  unitId: string;

  @ApiProperty({
    description: 'Уникальные идентификаторы проектов',
    example: ['project_1', 'project_2'],
    required: false,
  })
  projectIds: string[];

  @ApiProperty({
    description: 'Уникальный идентификатор действия',
    example: 'action_1',
    required: false,
  })
  actionId: string;
}
