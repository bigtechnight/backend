import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaService } from './prisma.service';
import { EventService } from './services/event.service';

@Module({
  imports: [],
  controllers: [AppController],
  providers: [AppService, PrismaService, EventService],
})
export class AppModule {}
