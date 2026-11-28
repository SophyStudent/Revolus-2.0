import { NestFactory } from '@nestjs/core';
import { FastifyAdapter, NestFastifyApplication } from '@nestjs/platform-fastify';
import { AppModule } from './app.module';
import { Rfc7807ExceptionFilter } from './common/filters/rfc7807-exception.filter';
import * as dotenv from 'dotenv';
import { existsSync } from 'fs';
import { resolve } from 'path';

for (const envPath of [
  resolve(__dirname, '../../../.env'),
  resolve(process.cwd(), '../../.env'),
  resolve(__dirname, '../.env'),
]) {
  if (existsSync(envPath)) {
    dotenv.config({ path: envPath });
    break;
  }
}

async function bootstrap() {
  if (!process.env.DATABASE_URL) {
    console.error('❌ ERROR: DATABASE_URL is not set in root .env');
    process.exit(1);
  }

  const app = await NestFactory.create<NestFastifyApplication>(
    AppModule,
    new FastifyAdapter({ bodyLimit: 5 * 1024 * 1024 }),
    { rawBody: true }
  );

  app.useGlobalFilters(new Rfc7807ExceptionFilter());
  app.enableCors({
    origin: process.env.CORS_ORIGIN || true,
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS',
    credentials: true,
  });

  const port = Number(process.env.PORT || 3005);
  await app.listen(port, '0.0.0.0');
  console.log(`✅ Fastify API running on http://localhost:${port}`);
}
bootstrap();
