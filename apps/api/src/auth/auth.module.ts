import { Module } from '@nestjs/common';
import { APP_GUARD } from '@nestjs/core';
import { AuthController } from './auth.controller';
import { AuthSyncService } from './auth-sync.service';
import { ClerkAuthGuard } from './clerk-auth.guard';
import { ClerkWebhookController } from './clerk-webhook.controller';

@Module({
  controllers: [AuthController, ClerkWebhookController],
  providers: [
    AuthSyncService,
    ClerkAuthGuard,
    {
      provide: APP_GUARD,
      useClass: ClerkAuthGuard,
    },
  ],
  exports: [AuthSyncService, ClerkAuthGuard],
})
export class AuthModule {}
