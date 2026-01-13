import {
  type User as PrismaUser,
  type UserBalance as PrismaUserBalance,
  type UserGameStore as PrismaUserGameStore,
  type UserGameStoreRound as PrismaUserGameStoreRound,
  type UserGameStoreRoundQuizChoice as PrismaUserGameStoreRoundQuizChoice,
  type UserGameStoreProject as PrismaUserGameStoreProject,
  type UserGameStoreEvent as PrismaUserGameStoreEvent,
} from '../../generated/prisma';

export interface AuthenticatedUser extends PrismaUser {
  balance: PrismaUserBalance;
  gameStore: PrismaUserGameStore & {
    rounds: (PrismaUserGameStoreRound & {
      quizChoices?: PrismaUserGameStoreRoundQuizChoice[];
      projects?: PrismaUserGameStoreProject[];
      events?: PrismaUserGameStoreEvent[];
    })[];
  };
}
