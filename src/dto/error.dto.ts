import { ApiProperty } from '@nestjs/swagger';
import {
  BadRequestErrorMessages,
  UnauthorizedErrorMessages,
} from '../types/error-messages.enum';

export class ErrorDto {
  @ApiProperty({
    description: 'HTTP статус код ошибки',
    example: 400,
  })
  statusCode: number;

  @ApiProperty({
    description: 'Сообщение об ошибке',
    example: 'Game is finished',
  })
  message: string;

  @ApiProperty({
    description: 'Тип ошибки',
    example: 'Bad Request',
  })
  error: string;
}

export class BadRequestErrorDto {
  @ApiProperty({
    description: 'HTTP статус код ошибки',
    example: 400,
  })
  statusCode: 400;

  @ApiProperty({
    description: 'Сообщение об ошибке валидации или игровой логики',
    enum: BadRequestErrorMessages,
    enumName: 'BadRequestErrorMessages',
    example: BadRequestErrorMessages.GAME_FINISHED,
  })
  message: string;

  @ApiProperty({
    description: 'Тип ошибки',
    example: 'Bad Request',
  })
  error: string;
}

export class UnauthorizedErrorDto {
  @ApiProperty({
    description: 'HTTP статус код ошибки',
    example: 401,
  })
  statusCode: 401;

  @ApiProperty({
    description: 'Сообщение об ошибке авторизации',
    enum: UnauthorizedErrorMessages,
    enumName: 'UnauthorizedErrorMessages',
    example: UnauthorizedErrorMessages.INVALID_TOKEN,
  })
  message: string;

  @ApiProperty({
    description: 'Тип ошибки',
    example: 'Unauthorized',
  })
  error: string;
}

export class InternalServerErrorDto {
  @ApiProperty({
    description: 'HTTP статус код ошибки',
    example: 500,
  })
  statusCode: 500;

  @ApiProperty({
    description: 'Сообщение об внутренней ошибке сервера',
    example: 'Internal server error',
  })
  message: string;

  @ApiProperty({
    description: 'Тип ошибки',
    example: 'Internal Server Error',
  })
  error: string;
}
