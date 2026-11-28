import { Controller, Get } from '@nestjs/common';
import type { MetricDefinition } from '@repo/database';
import { Public } from './auth/auth.decorators';
import { AppService } from './app.service';

@Controller()
export class AppController {
    constructor(private readonly appService: AppService) { }

    @Public()
    @Get()
    getHello(): string {
        return this.appService.getHello();
    }

    @Public()
    @Get('health')
    getHealth() {
        return { status: 'ok', service: 'revolus-api', timestamp: new Date().toISOString() };
    }

    @Get('metrics')
    async getMetrics(): Promise<MetricDefinition[]> {
        return await this.appService.getMetrics();
    }
}
