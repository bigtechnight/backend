import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe, VersioningType } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { APP_ENV } from './config';
import { EAppEnv } from './types';
import {
  GameDto,
  RoundDto,
  QuizDto,
  UnitDto,
  ProjectDto,
  ProfitsDto,
  GameEventDto,
} from './dto';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    cors:
      APP_ENV === EAppEnv.UNSTABLE
        ? (req, cb) => {
            return cb(null, {
              // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access,@typescript-eslint/no-unsafe-assignment
              origin: req['headers']['origin'],
              credentials: true,
              methods: '*',
            });
          }
        : undefined,
  });

  app.useGlobalPipes(new ValidationPipe());

  app.setGlobalPrefix('api');

  app.enableVersioning({
    type: VersioningType.URI,
  });

  // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access,@typescript-eslint/no-unsafe-call
  app.getHttpAdapter().getInstance().disable('x-powered-by');

  if (APP_ENV === EAppEnv.UNSTABLE) {
    const config = new DocumentBuilder()
      .setTitle('Big Tech Night')
      .setDescription('The Big Tech Night API documentation')
      .setVersion('1.0')
      .addBearerAuth()
      .addServer('/')
      .build();

    const document = SwaggerModule.createDocument(app, config, {
      extraModels: [
        // Импортируем все DTO чтобы они появились в схемах Swagger
        GameDto,
        RoundDto,
        QuizDto,
        UnitDto,
        ProjectDto,
        ProfitsDto,
        GameEventDto,
      ],
    });
    SwaggerModule.setup('api', app, document);
  }

  await app.listen(3000, '0.0.0.0');
}

bootstrap()
  .then(() => {
    console.log('Server is running on port 3000');
  })
  .catch((err) => {
    console.error('Server is not running', err);
  });
