import { Module } from '@nestjs/common';
import { ScoringService } from './scoring.service';
import { DatabaseModule } from '../common/database/database.module';

@Module({
    imports: [DatabaseModule],
    providers: [ScoringService],
    exports: [ScoringService],
})
export class ScoringModule {}
