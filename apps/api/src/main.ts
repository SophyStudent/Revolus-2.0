import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import * as dotenv from 'dotenv';
import { resolve } from 'path';

// Load environment variables from .env file
dotenv.config({ path: resolve(__dirname, '../.env') });

async function bootstrap() {
    // Validate required environment variables
    if (!process.env.DATABASE_URL) {
        console.error('❌ ERROR: DATABASE_URL is not set in environment variables');
        console.error('Please create a .env file in apps/api/ with DATABASE_URL');
        console.error('See .env.example for reference');
        process.exit(1);
    }

    const app = await NestFactory.create(AppModule);
    app.enableCors({
        origin: true,
        methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS',
        credentials: true,
    });
    
    const port = process.env.PORT || 3005;
    await app.listen(port);
    console.log(`✅ API server running on http://localhost:${port}`);
    console.log(`✅ Database: ${process.env.DATABASE_URL?.replace(/:[^:@]+@/, ':****@') || 'Not configured'}`);
}
bootstrap();
