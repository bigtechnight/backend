import {
  Body,
  Controller,
  Get,
  HttpStatus,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import {
  ApiOperation,
  ApiResponse,
  ApiTags,
  ApiBearerAuth,
} from '@nestjs/swagger';
import { AppService } from './app.service';
import { StartGameDto } from './dto/start-game.dto';
import { StartGameResponseDto } from './dto/start-game.response.dto';
import { GameDto } from './dto/game.dto';
import { SelectDto } from './dto/select.dto';
import { SelectResultDto } from './dto/select-result.dto';
import { CurrentGameStateDto } from './dto/current-game-state.dto';
import {
  BadRequestErrorDto,
  UnauthorizedErrorDto,
  InternalServerErrorDto,
} from './dto/error.dto';
import { AuthGuard } from './guards/auth.guard';
import { User } from './decorators/user.decorator';
import type { AuthenticatedUser } from './types/user.types';
import { GameResultDto } from './dto/game-result.dto';
import { GetLeaderboardDto, LeaderboardResponseDto } from './dto';
import { CheckNameDto } from '@/dto/check-name.dto';
import { CheckNameResponseDto } from '@/dto/chec-name-response.dto';

@ApiTags('game')
@Controller({ version: '1', path: 'game' })
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get('/ping')
  @ApiOperation({
    summary: 'Проверка работы сервера',
    description: 'Возвращает "pong" для проверки доступности API',
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Сервер работает',
    schema: {
      type: 'string',
      example: 'pong',
    },
  })
  getPing(): string {
    return this.appService.handlePing();
  }

  @Post('/checkName')
  @ApiOperation({
    operationId: 'checkName',
    summary: 'Проверить имя',
    description: 'Проверяет имя пользователя',
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Имя успешно проверено',
    type: CheckNameResponseDto,
  })
  checkName(@Body() checkNameDto: CheckNameDto) {
    return this.appService.handleCheckName(checkNameDto);
  }

  @Post('/start')
  @ApiOperation({
    operationId: 'gameStart',
    summary: 'Начать игру',
    description: 'Возвращает список всех пользователей с их балансами',
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Токен игры успешно получен',
    type: StartGameResponseDto,
  })
  @ApiResponse({
    status: HttpStatus.BAD_REQUEST,
    description: 'Имя занято',
    type: BadRequestErrorDto,
  })
  startGame(@Body() startGameDto: StartGameDto) {
    return this.appService.handleStartGame(startGameDto);
  }

  @Get('/data')
  @ApiOperation({
    operationId: 'gameData',
    summary: 'Получить данные игры',
    description:
      'Возвращает полную конфигурацию игры с раундами, викторинами, юнитами и проектами',
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Данные игры успешно получены',
    type: GameDto,
  })
  getGameData(): GameDto {
    return this.appService.getGameData();
  }

  @Get('/leaderboard')
  @ApiOperation({
    operationId: 'gameLeaderboard',
    summary: 'Получить таблицу лидеров',
    description: 'Возвращает таблицу лидеров игры',
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Данные игры успешно получены',
    type: LeaderboardResponseDto,
  })
  getGameLeaderboard(
    @Query() getLeaderboardDto: GetLeaderboardDto,
  ): Promise<LeaderboardResponseDto> {
    return this.appService.handleGetLeaderBoard(getLeaderboardDto);
  }

  @Post('/select')
  @UseGuards(AuthGuard)
  @ApiBearerAuth()
  @ApiOperation({
    operationId: 'gameSelect',
    summary: 'Выбрать юнит или проект',
    description:
      'Выбирает юнит или проект для игры. Требует Bearer токен в заголовке Authorization.',
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Выбор успешно выполнен',
    type: SelectResultDto,
  })
  @ApiResponse({
    status: HttpStatus.BAD_REQUEST,
    description: 'Ошибка валидации данных или игровой логики',
    type: BadRequestErrorDto,
  })
  @ApiResponse({
    status: HttpStatus.UNAUTHORIZED,
    description: 'Неверный или отсутствующий токен авторизации',
    type: UnauthorizedErrorDto,
  })
  @ApiResponse({
    status: HttpStatus.INTERNAL_SERVER_ERROR,
    description: 'Внутренняя ошибка сервера',
    type: InternalServerErrorDto,
  })
  select(
    @Body() selectDto: SelectDto,
    @User() user: AuthenticatedUser,
  ): Promise<SelectResultDto> {
    return this.appService.handleSelect(selectDto, user);
  }

  @Get('/result')
  @UseGuards(AuthGuard)
  @ApiBearerAuth()
  @ApiOperation({
    operationId: 'gameResult',
    summary: 'Получить результат игры',
    description:
      'Возвращает результат игры пользователя. Требует Bearer токен в заголовке Authorization.',
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Результат игры успешно получен',
    type: GameResultDto,
  })
  @ApiResponse({
    status: HttpStatus.BAD_REQUEST,
    description: 'Ошибка валидации данных или игровой логики',
    type: BadRequestErrorDto,
  })
  @ApiResponse({
    status: HttpStatus.UNAUTHORIZED,
    description: 'Неверный или отсутствующий токен авторизации',
    type: UnauthorizedErrorDto,
  })
  @ApiResponse({
    status: HttpStatus.INTERNAL_SERVER_ERROR,
    description: 'Внутренняя ошибка сервера',
    type: InternalServerErrorDto,
  })
  getGameResult(@User() user: AuthenticatedUser): Promise<GameResultDto> {
    return this.appService.handleGetGameResult(user);
  }

  @Get('/current')
  @UseGuards(AuthGuard)
  @ApiBearerAuth()
  @ApiOperation({
    operationId: 'gameCurrent',
    summary: 'Получить текущее состояние игры',
    description:
      'Возвращает текущий прогресс игры пользователя, включая раунд, баланс и статистику. Требует Bearer токен в заголовке Authorization.',
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Текущее состояние игры успешно получено',
    type: CurrentGameStateDto,
  })
  @ApiResponse({
    status: HttpStatus.UNAUTHORIZED,
    description: 'Неверный или отсутствующий токен авторизации',
    type: UnauthorizedErrorDto,
  })
  @ApiResponse({
    status: HttpStatus.INTERNAL_SERVER_ERROR,
    description: 'Внутренняя ошибка сервера',
    type: InternalServerErrorDto,
  })
  getCurrentGameState(
    @User() user: AuthenticatedUser,
  ): Promise<CurrentGameStateDto> {
    return this.appService.handleGetCurrentGameState(user);
  }
}
