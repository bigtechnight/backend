import { ApiProperty } from '@nestjs/swagger';

export class CheckNameResponseDto {
  @ApiProperty({
    description: 'Доступно ли имя',
    example: true,
  })
  isAvailable: boolean;
}
