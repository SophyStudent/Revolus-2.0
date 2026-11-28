import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import * as dotenv from 'dotenv';
import { existsSync } from 'fs';
import { resolve } from 'path';

// Load shared root .env first, with local apps/api/.env fallback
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
        console.error('Copy .env.example to .env at the repo root and set DATABASE_URL.');
        process.exit(1);
    }

    const app = await NestFactory.create(AppModule, { rawBody: true });
    app.enableCors({
        origin: process.env.CORS_ORIGIN || true,
        methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS',
        credentials: true,
    });

    const port = process.env.PORT || 3005;
    await app.listen(port);
    console.log(`✅ API server running on http://localhost:${port}`);
    console.log(`✅ Database: ${process.env.DATABASE_URL?.replace(/:[^:@]+@/, ':****@') || 'Not configured'}`);
}
bootstrap();
