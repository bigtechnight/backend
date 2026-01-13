import { BadRequestException, Injectable } from '@nestjs/common';
import { PrismaService } from './prisma.service';
import { StartGameDto } from './dto/start-game.dto';
import { GameDto } from './dto/game.dto';
import { RoundDto } from './dto/round.dto';
import { UnitDto } from './dto/unit.dto';
import { ProjectDto } from './dto/project.dto';
import { gameData } from './game.data';
import { SelectDto } from './dto/select.dto';
import { AuthenticatedUser } from './types/user.types';
import { EventService } from './services/event.service';
import { EventType } from './types/event-type.enum';
import {
  GameEventDto,
  SelectResultDto,
  CurrentGameStateDto,
  ScreenType,
  ProfitsDto,
} from './dto';
import { BadRequestErrorMessages } from './types/error-messages.enum';
import {
  type UserGameStoreRound as PrismaUserGameStoreRound,
  type UserBalance as PrismaUserBalance,
  type UserGameStore as PrismaUserGameStore,
  type UserGameStoreRoundQuizChoice as PrismaUserGameStoreRoundQuizChoice,
  type UserGameStoreProject as PrismaUserGameStoreProject,
  type UserGameStoreEvent as PrismaUserGameStoreEvent,
  type UserGameStoreAction as PrismaUserGameStoreAction,
} from '../generated/prisma';
import { GameResultDto } from './dto/game-result.dto';
import { GetLeaderboardDto } from './dto/get-leaderboard.dto';
import { LeaderboardResponseDto } from './dto/leaderboard-response.dto';
import { LeaderBoardDto } from './dto/leader-board.dto';
import { ActionDto } from '@/dto/action.dto';
import { CheckNameDto } from '@/dto/check-name.dto';
import { CheckNameResponseDto } from '@/dto/chec-name-response.dto';

type RoundWithRelations = PrismaUserGameStoreRound & {
  quizChoices?: PrismaUserGameStoreRoundQuizChoice[];
  projects?: PrismaUserGameStoreProject[];
  actions?: PrismaUserGameStoreAction[];
  events?: PrismaUserGameStoreEvent[];
};

type GameStoreWithRelations = PrismaUserGameStore & {
  rounds: RoundWithRelations[];
};

const ACTIONS_LIMIT = 5;
const PROJECTS_LIMIT = ACTIONS_LIMIT * 2;

@Injectable()
export class AppService {
  constructor(
    private prisma: PrismaService,
    private eventService: EventService,
  ) {}

  handlePing(): string {
    return 'pong';
  }

  async handleCheckName(
    checkNameDto: CheckNameDto,
  ): Promise<CheckNameResponseDto> {
    const user = await this.prisma.user.findUnique({
      where: { name: checkNameDto.name },
      select: {
        id: true,
      },
    });
    return { isAvailable: !user };
  }

  async handleGetLeaderBoard(
    getLeaderboardDto: GetLeaderboardDto,
  ): Promise<LeaderboardResponseDto> {
    const pageNumber = Number(getLeaderboardDto.page ?? 1);
    let limitNumber = Number(getLeaderboardDto.limit ?? 10);
    const skip = (pageNumber - 1) * limitNumber;

    if (limitNumber > 20) {
      limitNumber = 20;
    }

    const totalPlayers = await this.prisma.userGameStore.count({
      where: {
        finished: true,
      },
    });

    const leaderBoard = await this.prisma.userGameStore.findMany({
      where: {
        finished: true,
      },
      include: {
        user: {
          include: {
            balance: true,
          },
        },
      },
      orderBy: {
        user: {
          balance: {
            cash: 'desc',
          },
        },
      },
      skip: skip,
      take: limitNumber,
    });

    const totalPages = Math.ceil(totalPlayers / limitNumber);
    const hasNextPage = pageNumber < totalPages;
    const hasPreviousPage = pageNumber > 1;

    const players: LeaderBoardDto[] = leaderBoard.map((gameStore, index) => ({
      place: skip + index + 1,
      name: gameStore.user.name,
      cash: gameStore.user.balance?.cash ?? 0,
    }));

    return {
      players,
      totalPlayers,
      totalPages,
      currentPage: pageNumber,
      pageSize: limitNumber,
      hasNextPage,
      hasPreviousPage,
    };
  }

  async handleGetGameResult(user: AuthenticatedUser): Promise<GameResultDto> {
    if (!user.gameStore.finished) {
      throw new BadRequestException(BadRequestErrorMessages.GAME_NOT_FINISHED);
    }

    const userPlace = await this.prisma.userGameStore.count({
      where: {
        finished: true,
        user: {
          balance: {
            cash: {
              gte: user.balance.cash,
            },
          },
        },
      },
    });

    return {
      userName: user.name,
      cash: user.balance.cash,
      techDebt: user.balance.techDebt,
      developingSpeed: user.balance.developingSpeed,
      userPlace,
    };
  }

  async handleStartGame(
    startGameDto: StartGameDto,
  ): Promise<{ token: string }> {
    if (!(await this.handleCheckName({ name: startGameDto.name }))) {
      throw new BadRequestException(BadRequestErrorMessages.NAME_NOT_AVAILABLE);
    }
    const user = await this.prisma.user.create({
      data: {
        name: startGameDto.name,
        token: crypto.randomUUID(),
        balance: {
          create: {
            cash: gameData.statCash,
            techDebt: gameData.statTechDebt,
            developingSpeed: gameData.statDevelopingSpeed,
          },
        },
        gameStore: {
          create: {
            passive_cash: 0,
            passive_developingSpeed: 0,
            rounds: {
              create: [
                {
                  roundId: gameData.rounds[0].id,
                  earned_cash: 0,
                  earned_techDebt: 0,
                  earned_developingSpeed: 0,
                  start_cash: gameData.statCash,
                  start_techDebt: gameData.statTechDebt,
                  start_developingSpeed: gameData.statDevelopingSpeed,
                },
              ],
            },
          },
        },
      },
      include: {
        balance: true,
        gameStore: {
          include: {
            rounds: true,
          },
        },
      },
    });

    return { token: user.token };
  }

  getGameData(): GameDto {
    return gameData;
  }

  async handleSelect(
    selectDto: SelectDto,
    user: AuthenticatedUser,
  ): Promise<SelectResultDto> {
    this.validateGameState(user);
    this.validateSelectInput(selectDto);

    const { currentRound, gameDataRound } = this.getCurrentRoundData(user);

    let nextQuiz: string | null = null;
    let needMoreProjects = true;
    let finalCurrentRound: RoundWithRelations = currentRound;
    let event: GameEventDto | null = null;

    // Получаем актуальный баланс в начале
    let currentBalance = await this.prisma.userBalance.findUnique({
      where: { userId: user.id },
    });

    if (selectDto.unitId) {
      const unitResult = await this.handleUnitSelection(
        selectDto.unitId,
        currentBalance!,
        currentRound,
        gameDataRound,
      );
      nextQuiz = unitResult.nextQuiz;
      currentBalance = unitResult.updatedBalance;
      finalCurrentRound = unitResult.updatedRound;
    }

    if (selectDto.actionId) {
      const actionResult = await this.handleActionSelection(
        selectDto.actionId,
        currentBalance!,
        finalCurrentRound,
        gameDataRound,
      );
      needMoreProjects = actionResult.needMoreProjects;
      finalCurrentRound = actionResult.finalCurrentRound;
      currentBalance = actionResult.updatedBalance;
      event = actionResult.event;
    }

    if (selectDto.projectIds?.length) {
      const projectResult = await this.handleProjectSelection(
        selectDto.projectIds,
        currentBalance!,
        finalCurrentRound,
        gameDataRound,
      );
      needMoreProjects = projectResult.needMoreProjects;
      finalCurrentRound = projectResult.finalCurrentRound;
      currentBalance = projectResult.updatedBalance;
      event = projectResult.event;
    }

    return await this.determineNextSteps(
      user,
      finalCurrentRound,
      gameDataRound,
      needMoreProjects,
      nextQuiz,
      currentBalance,
      event,
    );
  }

  private validateGameState(user: AuthenticatedUser): void {
    if (user.gameStore.finished) {
      throw new BadRequestException(BadRequestErrorMessages.GAME_FINISHED);
    }
  }

  private validateSelectInput(selectDto: SelectDto): void {
    // Проверяем, что хотя бы одно поле заполнено
    if (
      !selectDto.unitId &&
      !selectDto.actionId &&
      !selectDto.projectIds?.length
    ) {
      throw new BadRequestException(BadRequestErrorMessages.NO_SELECTION);
    }

    // Если выбран unitId, то другие поля должны быть пустыми
    if (
      selectDto.unitId &&
      (selectDto.projectIds?.length > 0 || selectDto.actionId)
    ) {
      throw new BadRequestException(BadRequestErrorMessages.INVALID_SELECTION);
    }

    // actionId и projectIds не могут быть заполнены одновременно
    if (selectDto.actionId && selectDto.projectIds?.length > 0) {
      throw new BadRequestException(BadRequestErrorMessages.INVALID_SELECTION);
    }

    // Если не выбран unitId, то должен быть выбран либо actionId, либо projectIds
    if (
      !selectDto.unitId &&
      !selectDto.actionId &&
      !selectDto.projectIds?.length
    ) {
      throw new BadRequestException(BadRequestErrorMessages.NO_SELCTED_ACTION);
    }
  }

  private getCurrentRoundData(user: AuthenticatedUser): {
    currentRound: RoundWithRelations;
    gameDataRound: RoundDto;
  } {
    const currentRound =
      user.gameStore.rounds[user.gameStore.rounds.length - 1];

    if (!currentRound) {
      throw new BadRequestException(BadRequestErrorMessages.NO_ROUNDS_FOUND);
    }

    const gameDataRound = gameData.rounds.find(
      (round) => round.id === currentRound.roundId,
    );

    if (!gameDataRound) {
      throw new BadRequestException(BadRequestErrorMessages.NO_ROUNDS_FOUND);
    }

    return { currentRound, gameDataRound };
  }

  private async handleUnitSelection(
    unitId: string,
    currentBalance: PrismaUserBalance,
    currentRound: RoundWithRelations,
    gameDataRound: RoundDto,
  ): Promise<{
    nextQuiz: string | null;
    updatedBalance: PrismaUserBalance;
    updatedRound: RoundWithRelations;
  }> {
    const quizIndex = currentRound.quizChoices?.length ?? 0;

    if (quizIndex >= gameDataRound.quiz.length) {
      throw new BadRequestException(
        BadRequestErrorMessages.NO_MORE_QUIZ_CHOICES,
      );
    }

    const unit = gameDataRound.quiz[quizIndex].units.find(
      (unit: UnitDto) => unit.id === unitId,
    );

    if (!unit) {
      throw new BadRequestException(BadRequestErrorMessages.UNIT_NOT_FOUND);
    }

    this.validateCashForPurchase(currentBalance.cash, unit.cost);

    // Обновляем баланс пользователя
    const updatedBalance = await this.updateUserBalance(currentBalance, unit);

    // Обновляем статистику раунда
    const updatedRound = await this.updateRoundStats(currentRound, unit);

    // Создаем события от юнита
    await this.createEvents(currentRound.id, unit.events);

    // Записываем выбор квиза
    await this.recordQuizChoice(currentRound.id, unitId);

    // Определяем следующий квиз
    const nextQuiz = gameDataRound.quiz[quizIndex + 1]?.id || null;

    return {
      nextQuiz,
      updatedBalance,
      updatedRound,
    };
  }

  private async handleActionSelection(
    actionId: string,
    currentBalance: PrismaUserBalance,
    currentRound: RoundWithRelations,
    gameDataRound: RoundDto,
  ): Promise<{
    needMoreProjects: boolean;
    finalCurrentRound: RoundWithRelations;
    updatedBalance: PrismaUserBalance;
    event: GameEventDto | null;
  }> {
    const action = gameDataRound.actions.find(
      (action: ActionDto) => action.id === actionId,
    );

    if (!action) {
      throw new BadRequestException(BadRequestErrorMessages.ACTION_NOT_FOUND);
    }

    this.validateCashForPurchase(currentBalance.cash, action.cost);

    const updatedBalance = await this.updateUserBalance(currentBalance, action);

    const updatedRound = await this.updateRoundStats(currentRound, action);

    await this.createEvents(currentRound.id, action.events);

    await this.recordActionChoice(currentRound.id, actionId);

    return {
      needMoreProjects:
        (await this.prisma.userGameStoreAction.count({
          where: {
            userGameStoreRoundId: currentRound.id,
          },
        })) < ACTIONS_LIMIT,
      finalCurrentRound: updatedRound,
      updatedBalance,
      event: null,
    };
  }

  private async handleProjectSelection(
    projectIds: string[],
    currentBalance: PrismaUserBalance,
    currentRound: RoundWithRelations,
    gameDataRound: RoundDto,
  ): Promise<{
    needMoreProjects: boolean;
    finalCurrentRound: RoundWithRelations;
    updatedBalance: PrismaUserBalance;
    event: GameEventDto | null;
  }> {
    this.validateProjectSelection(projectIds, gameDataRound);

    const projects = gameDataRound.projects.filter((project: ProjectDto) =>
      projectIds.includes(project.id),
    );

    const projectsCost = projects.reduce(
      (acc: number, project: ProjectDto) => acc + project.cost,
      0,
    );
    this.validateCashForPurchase(currentBalance.cash, projectsCost);

    const updatedData = await this.processProjects(
      projects,
      currentBalance,
      currentRound,
      gameDataRound,
    );
    let finalUserBalance = updatedData.userBalance;
    let finalCurrentRound = updatedData.currentRound;
    const event = updatedData.event;

    const projectTypes = new Set(
      projects.map((project: ProjectDto) => project.type),
    );

    if (!projectTypes.has('techDebt')) {
      const penaltyResult = await this.applyTechDebtPenalty(
        finalUserBalance,
        finalCurrentRound,
        gameDataRound,
      );
      finalUserBalance = penaltyResult.userBalance;
      finalCurrentRound = penaltyResult.currentRound as RoundWithRelations;
    }

    const needMoreProjects = await this.checkIfMoreProjectsNeeded(
      finalCurrentRound.id,
    );

    return {
      needMoreProjects,
      finalCurrentRound,
      updatedBalance: finalUserBalance,
      event,
    };
  }

  private validateProjectSelection(
    projectIds: string[],
    gameDataRound: RoundDto,
  ): void {
    const projectTypes = new Set(
      projectIds.map(
        (id) =>
          gameDataRound.projects.find(
            (project: ProjectDto) => project.id === id,
          )?.type,
      ),
    );

    if (projectTypes.size !== 2) {
      throw new BadRequestException(
        BadRequestErrorMessages.MUST_SELECT_TWO_PROJECTS,
      );
    }
  }

  private validateCashForPurchase(currentCash: number, cost: number): void {
    if (currentCash - cost < 0) {
      // throw new BadRequestException(BadRequestErrorMessages.NOT_ENOUGH_CASH);
    }
  }

  private async updateUserBalance<
    T extends { cost: number; profits: ProfitsDto },
  >(userBalance: PrismaUserBalance, unit: T): Promise<PrismaUserBalance> {
    return await this.prisma.userBalance.update({
      where: { id: userBalance.id },
      data: {
        cash: userBalance.cash - unit.cost + unit.profits.cash,
        techDebt: userBalance.techDebt + unit.profits.techDebt,
        developingSpeed: userBalance.developingSpeed + unit.profits.speed,
      },
    });
  }

  private async updateRoundStats<
    T extends { cost: number; profits: ProfitsDto },
  >(currentRound: RoundWithRelations, unit: T): Promise<RoundWithRelations> {
    const updatedRound = await this.prisma.userGameStoreRound.update({
      where: { id: currentRound.id },
      data: {
        earned_cash: currentRound.earned_cash - unit.cost + unit.profits.cash,
        earned_techDebt: currentRound.earned_techDebt + unit.profits.techDebt,
        earned_developingSpeed:
          currentRound.earned_developingSpeed + unit.profits.speed,
      },
      include: {
        quizChoices: true,
        projects: true,
        events: true,
        actions: true,
      },
    });

    // Возвращаем обновленный раунд с сохранением дополнительных полей
    return { ...currentRound, ...updatedRound } as RoundWithRelations;
  }

  private async createEvents(
    roundId: string,
    events: GameEventDto[],
  ): Promise<void> {
    for (const event of events) {
      await this.prisma.userGameStoreEvent.create({
        data: {
          userGameStoreRoundId: roundId,
          eventId: event.id,
        },
      });
    }
  }

  private async recordQuizChoice(
    roundId: string,
    unitId: string,
  ): Promise<void> {
    await this.prisma.userGameStoreRoundQuizChoice.create({
      data: {
        userGameStoreRoundId: roundId,
        unitId: unitId,
      },
    });
  }

  private async recordActionChoice(
    roundId: string,
    actionId: string,
  ): Promise<void> {
    await this.prisma.userGameStoreAction.create({
      data: {
        userGameStoreRoundId: roundId,
        actionId: actionId,
      },
    });
  }

  private async processProjects(
    projects: ProjectDto[],
    currentBalance: PrismaUserBalance,
    currentRound: RoundWithRelations,
    gameDataRound: RoundDto,
  ): Promise<{
    userBalance: PrismaUserBalance;
    userGameStore: GameStoreWithRelations;
    currentRound: RoundWithRelations;
    event: GameEventDto | null;
  }> {
    let userBalance = currentBalance;

    // Получаем актуальный gameStore
    let userGameStore = (await this.prisma.userGameStore.findUnique({
      where: { userId: currentBalance.userId },
      include: { rounds: true },
    })) as GameStoreWithRelations;

    for (const project of projects) {
      // Используем актуальные passive балансы
      const additionalCash =
        (project.profits?.cash ?? 0) + (userGameStore?.passive_cash ?? 0);
      const additionalSpeed =
        (project.profits?.speed ?? 0) +
        (userGameStore?.passive_developingSpeed ?? 0);

      userBalance = await this.prisma.userBalance.update({
        where: { userId: userBalance.userId },
        data: {
          cash: userBalance.cash - project.cost + additionalCash,
          techDebt: userBalance.techDebt + (project.profits?.techDebt ?? 0),
          developingSpeed: userBalance.developingSpeed + additionalSpeed,
        },
      });

      currentRound = await this.prisma.userGameStoreRound.update({
        where: { id: currentRound.id },
        data: {
          earned_cash: currentRound.earned_cash - project.cost + additionalCash,
          earned_techDebt:
            currentRound.earned_techDebt + (project.profits?.techDebt ?? 0),
          earned_developingSpeed:
            currentRound.earned_developingSpeed + additionalSpeed,
        },
        include: {
          quizChoices: true,
          projects: true,
          events: true,
          actions: true,
        },
      });

      // Получаем обновленные данные после применения эффектов проекта
      const updatedData = await this.applyProjectTypeEffects(
        project,
        userBalance,
        userGameStore,
        currentRound,
      );

      // Обновляем локальные переменные актуальными данными
      if (updatedData.userBalance) {
        userBalance = updatedData.userBalance;
      }
      if (updatedData.userGameStore) {
        userGameStore = updatedData.userGameStore;
      }
      if (updatedData.currentRound) {
        currentRound = updatedData.currentRound;
      }

      await this.prisma.userGameStoreProject.create({
        data: {
          userGameStoreRoundId: currentRound.id,
          projectId: project.id,
        },
      });
    }

    // Получаем свежие данные после всех обновлений
    const freshCurrentRound = (await this.prisma.userGameStoreRound.findUnique({
      where: { id: currentRound.id },
      include: {
        quizChoices: true,
        projects: true,
        events: true,
        actions: true,
      },
    })) as RoundWithRelations;

    // Обрабатываем случайное событие
    const event = await this.getRandomEvent(
      userBalance,
      freshCurrentRound,
      gameDataRound,
    );

    if (event) {
      await this.prisma.userGameStoreEvent.deleteMany({
        where: {
          eventId: event.id,
          userGameStoreRoundId: currentRound.id,
        },
      });

      userBalance = await this.prisma.userBalance.update({
        where: { id: userBalance.id },
        data: {
          techDebt: userBalance.techDebt + (event.profits?.techDebt ?? 0),
          developingSpeed:
            userBalance.developingSpeed + (event.profits?.speed ?? 0),
          cash: userBalance.cash + (event.profits?.cash ?? 0),
        },
      });

      currentRound = await this.prisma.userGameStoreRound.update({
        where: { id: currentRound.id },
        data: {
          earned_techDebt:
            currentRound.earned_techDebt + (event.profits?.techDebt ?? 0),
          earned_developingSpeed:
            currentRound.earned_developingSpeed + (event.profits?.speed ?? 0),
          earned_cash: currentRound.earned_cash + (event.profits?.cash ?? 0),
        },
        include: {
          quizChoices: true,
          projects: true,
          events: true,
          actions: true,
        },
      });
    }

    return {
      userBalance,
      userGameStore,
      currentRound,
      event,
    };
  }

  private async applyProjectTypeEffects(
    project: ProjectDto,
    userBalance: PrismaUserBalance,
    userGameStore: GameStoreWithRelations,
    currentRound: RoundWithRelations,
  ): Promise<{
    userBalance?: PrismaUserBalance;
    userGameStore?: GameStoreWithRelations;
    currentRound?: RoundWithRelations;
  }> {
    const result: {
      userBalance?: PrismaUserBalance;
      userGameStore?: GameStoreWithRelations;
      currentRound?: RoundWithRelations;
    } = {};

    if (project.type === 'marketing') {
      result.userGameStore = await this.prisma.userGameStore.update({
        where: { id: userGameStore.id },
        data: {
          passive_cash:
            userGameStore.passive_cash + (project.profits?.cash ?? 0),
          passive_developingSpeed:
            userGameStore.passive_developingSpeed +
            (project.profits?.speed ?? 0),
        },
        include: { rounds: true },
      });
    }

    if (project.type === 'product') {
      const addingCash =
        50000 * Math.round(1 + userBalance.developingSpeed / 100);
      result.userBalance = await this.prisma.userBalance.update({
        where: { id: userBalance.id },
        data: {
          cash: userBalance.cash + addingCash,
        },
      });

      result.currentRound = await this.prisma.userGameStoreRound.update({
        where: { id: currentRound.id },
        data: {
          earned_cash: currentRound.earned_cash + addingCash,
        },
        include: {
          quizChoices: true,
          projects: true,
          events: true,
          actions: true,
        },
      });
    }

    return result;
  }

  private async applyTechDebtPenalty(
    userBalance: PrismaUserBalance,
    currentRound: RoundWithRelations,
    gameDataRound: RoundDto,
  ): Promise<{
    userBalance: PrismaUserBalance;
    currentRound: PrismaUserGameStoreRound;
  }> {
    const negativeEvents = gameDataRound.projects
      .filter((project: ProjectDto) => project.type === 'techDebt')
      .flatMap((project: ProjectDto) => project.events)
      .filter(
        (event: GameEventDto) =>
          event.type === EventType.BAD || event.type === EventType.SUPERBAD,
      );

    if (negativeEvents.length > 0) {
      for (const event of negativeEvents) {
        await this.prisma.userGameStoreEvent.create({
          data: {
            userGameStoreRoundId: currentRound.id,
            eventId: event.id,
          },
        });
      }
    }

    const updatedUserBalance = await this.prisma.userBalance.update({
      where: { id: userBalance.id },
      data: {
        techDebt: userBalance.techDebt + 15,
      },
    });

    const updatedCurrentRound = await this.prisma.userGameStoreRound.update({
      where: { id: currentRound.id },
      data: {
        earned_techDebt: currentRound.earned_techDebt + 15,
      },
      include: {
        quizChoices: true,
        projects: true,
        events: true,
        actions: true,
      },
    });

    return {
      userBalance: updatedUserBalance,
      currentRound: updatedCurrentRound,
    };
  }

  private async checkIfMoreProjectsNeeded(roundId: string): Promise<boolean> {
    const projectCount = await this.prisma.userGameStoreProject.count({
      where: { userGameStoreRoundId: roundId },
    });
    return projectCount < PROJECTS_LIMIT;
  }

  private async determineNextSteps(
    user: AuthenticatedUser,
    currentRound: RoundWithRelations,
    gameDataRound: RoundDto,
    needMoreProjects: boolean,
    nextQuiz: string | null,
    currentBalance: PrismaUserBalance | null,
    event: GameEventDto | null,
  ): Promise<SelectResultDto> {
    // Получаем свежий currentRound с актуальными quizChoices и projects
    const freshCurrentRound = (await this.prisma.userGameStoreRound.findUnique({
      where: { id: currentRound.id },
      include: {
        quizChoices: true,
        projects: true,
        events: true,
        actions: true,
      },
    })) as RoundWithRelations;

    let nextRound: string | null = null;
    let finished = false;

    const balance = await this.prisma.userBalance.findUnique({
      where: { userId: user.id },
    });

    if ((freshCurrentRound.actions?.length ?? 0) >= ACTIONS_LIMIT) {
      const nextRoundIndex =
        gameData.rounds.findIndex((i) => i.id === currentRound.roundId) + 1;

      if (nextRoundIndex < gameData.rounds.length) {
        nextRound = gameData.rounds[nextRoundIndex].id;
        await this.prisma.userGameStoreRound.create({
          data: {
            userGameStoreId: user.gameStore.id,
            roundId: nextRound,
            earned_cash: 0,
            earned_techDebt: 0,
            earned_developingSpeed: 0,
            start_cash: balance?.cash ?? 0,
            start_techDebt: balance?.techDebt ?? 0,
            start_developingSpeed: balance?.developingSpeed ?? 0,
          },
          include: {
            quizChoices: true,
            projects: true,
            events: true,
            actions: true,
          },
        });
      }

      if (!nextRound) {
        finished = true;
        await this.finishGame(user.gameStore.id);
      }
    }

    await this.prisma.userGameStoreRound.update({
      where: { id: currentRound.id },
      data: {
        start_cash: balance?.cash ?? 0,
        start_techDebt: balance?.techDebt ?? 0,
        start_developingSpeed: balance?.developingSpeed ?? 0,
      },
      include: {
        quizChoices: true,
        projects: true,
        events: true,
        actions: true,
      },
    });

    return {
      nextQuiz,
      needMoreProjects,
      nextRound,
      event,
      finished,
      allChoices: {
        units:
          freshCurrentRound.quizChoices?.map((choice) => choice.unitId) ?? [],
        projects:
          freshCurrentRound.projects?.map((project) => project.projectId) ?? [],
        actions:
          freshCurrentRound.actions?.map((action) => action.actionId) ?? [],
      },
      currentRound: {
        earned_cash: freshCurrentRound.earned_cash,
        earned_techDebt: freshCurrentRound.earned_techDebt,
        earned_developingSpeed: freshCurrentRound.earned_developingSpeed,
        start_cash: freshCurrentRound.start_cash,
        start_techDebt: freshCurrentRound.start_techDebt,
        start_developingSpeed: freshCurrentRound.start_developingSpeed,
      },
      currentBalance: {
        cash: balance?.cash ?? 0,
        developingSpeed: balance?.developingSpeed ?? 0,
        techDebt: balance?.techDebt ?? 0,
      },
    };
  }

  private async getRandomEvent(
    currentBalance: PrismaUserBalance | null,
    currentRound: RoundWithRelations,
    gameDataRound: RoundDto,
  ): Promise<GameEventDto | null> {
    const events = await this.prisma.userGameStoreEvent.findMany({
      where: { userGameStoreRoundId: currentRound.id },
    });

    if (events.length === 0) {
      return null;
    }

    // Собираем все события из текущего раунда (юниты + проекты)
    const allRoundEvents: GameEventDto[] = [];

    // События из юнитов
    gameDataRound.quiz.forEach((quiz) => {
      quiz.units.forEach((unit: UnitDto) => {
        allRoundEvents.push(...unit.events);
      });
    });

    // События из проектов
    gameDataRound.projects?.forEach((project: ProjectDto) => {
      allRoundEvents.push(...project.events);
    });

    // Находим события пользователя по их ID
    const userEvents = events
      .map((userEvent) =>
        allRoundEvents.find(
          (roundEvent) => roundEvent.id === userEvent.eventId,
        ),
      )
      .filter((event): event is GameEventDto => event !== undefined);

    if (userEvents.length > 0) {
      return this.eventService.getRandomEventByTechDebt(
        currentBalance?.techDebt ?? 0,
        userEvents,
      );
    }

    return null;
  }

  private async finishGame(gameStoreId: string): Promise<void> {
    await this.prisma.userGameStore.update({
      where: { id: gameStoreId },
      data: { finished: true },
    });
  }

  async handleGetCurrentGameState(
    user: AuthenticatedUser,
  ): Promise<CurrentGameStateDto> {
    const { currentRound, gameDataRound } = this.getCurrentRoundData(user);

    // Получаем свежий currentRound с актуальными quizChoices
    const freshCurrentRound = (await this.prisma.userGameStoreRound.findUnique({
      where: { id: currentRound.id },
      include: {
        quizChoices: true,
        projects: true,
        events: true,
        actions: true,
      },
    })) as RoundWithRelations;

    // Получаем свежий баланс
    const currentBalance = await this.prisma.userBalance.findUnique({
      where: { userId: user.id },
    });

    const quizIndex = freshCurrentRound.quizChoices?.length ?? 0;
    let screenType = ScreenType.QUIZ;

    if (quizIndex >= gameDataRound.quiz.length) {
      const selectedProjectsCount = (freshCurrentRound.projects ?? []).length;
      const selectedActionsCount = (freshCurrentRound.actions ?? []).length;

      screenType =
        selectedProjectsCount / 2 !== selectedActionsCount
          ? ScreenType.ACTIONS
          : ScreenType.PROJECTS;
    }

    if (user.gameStore.finished) {
      screenType = ScreenType.RESULT;
    }

    return {
      currentRoundId: freshCurrentRound.roundId,
      currentBalance: currentBalance!,
      screenType: screenType,
      quizId: gameDataRound.quiz[quizIndex]?.id ?? null,
      isFinished: user.gameStore.finished,
      selectedActionIds:
        freshCurrentRound.actions?.map((action) => action.actionId) ?? [],
      selectedProjectIds:
        freshCurrentRound.projects?.map((project) => project.projectId) ?? [],
    };
  }
}
