import { Controller, Get } from '@nestjs/common';
import type { MetricDefinition } from '@repo/database';
import { AppService } from './app.service';

@Controller()
export class AppController {
    constructor(private readonly appService: AppService) { }

    @Get()
    getHello(): string {
        return this.appService.getHello();
    }

    @Get('metrics')
    async getMetrics(): Promise<MetricDefinition[]> {
        return await this.appService.getMetrics();
    }
}
