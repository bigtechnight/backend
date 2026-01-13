import { ApiProperty } from '@nestjs/swagger';

export class StartGameResponseDto {
  @ApiProperty({
    description: 'Токен игры',
  })
  token: string;
}
