import { type INestApplication, ValidationPipe } from '@nestjs/common';
import helmet from 'helmet';
import { TypeOrmExceptionFilter } from './common/typeorm-exception.filter.js';

export function configurarApp(app: INestApplication) {
  app.setGlobalPrefix('api');

  app.use(helmet());
  app.enableCors({
    origin: (process.env.CORS_ORIGIN ?? 'http://localhost:4200')
      .split(',')
      .map((origen) => origen.trim()),
  });
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );
  app.useGlobalFilters(new TypeOrmExceptionFilter());
}
