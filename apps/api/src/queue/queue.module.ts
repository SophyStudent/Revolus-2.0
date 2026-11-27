import { Module } from '@nestjs/common';
import { BullModule } from '@nestjs/bullmq';

@Module({
  imports: [
    BullModule.registerQueue(
      { name: 'scan' },
      { name: 'fix' },
      { name: 'report' },
      { name: 'notification' },
      { name: 'monitoring' }
    ),
  ],
  exports: [BullModule],
})
export class QueueModule {}
