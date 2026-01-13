import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { Request } from 'express';
import { PrismaService } from '../prisma.service';
import { AuthenticatedUser } from '../types/user.types';
import { UnauthorizedErrorMessages } from '../types/error-messages.enum';

export interface AuthenticatedRequest extends Request {
  user: AuthenticatedUser;
}

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(private readonly prisma: PrismaService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<AuthenticatedRequest>();
    const authHeader = request.headers.authorization;

    if (!authHeader) {
      throw new UnauthorizedException(
        UnauthorizedErrorMessages.MISSING_AUTH_HEADER,
      );
    }

    const [bearer, token] = authHeader.split(' ');

    if (bearer !== 'Bearer' || !token) {
      throw new UnauthorizedException(
        UnauthorizedErrorMessages.INVALID_AUTH_FORMAT,
      );
    }

    try {
      const user = await this.prisma.user.findUnique({
        where: { token },
        include: {
          balance: true,
          gameStore: {
            include: {
              rounds: {
                include: {
                  quizChoices: true,
                  projects: true,
                  events: true,
                  actions: true,
                },
              },
            },
          },
        },
      });

      if (!user) {
        throw new UnauthorizedException(
          UnauthorizedErrorMessages.INVALID_TOKEN,
        );
      }

      request.user = user as AuthenticatedUser;
      return true;
    } catch (error) {
      if (error instanceof UnauthorizedException) {
        throw error;
      }
      throw new UnauthorizedException(
        UnauthorizedErrorMessages.TOKEN_VALIDATION_FAILED,
      );
    }
  }
}
