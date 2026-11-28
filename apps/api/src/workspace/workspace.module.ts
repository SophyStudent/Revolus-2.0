import { Module } from '@nestjs/common';
import { IntelligenceModule } from '../intelligence/intelligence.module';
import { WorkspaceController } from './workspace.controller';

@Module({
  imports: [IntelligenceModule],
  controllers: [WorkspaceController],
})
export class WorkspaceModule {}
