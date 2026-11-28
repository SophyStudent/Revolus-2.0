import {
  BadRequestException,
  Controller,
  Headers,
  HttpCode,
  Logger,
  Post,
  Req,
} from '@nestjs/common';
import { Public } from './auth.decorators';
import { AuthSyncService } from './auth-sync.service';
import { verifyClerkWebhookSignature } from './clerk-webhook.util';

@Controller('api/v1/webhooks/clerk')
export class ClerkWebhookController {
  private readonly logger = new Logger(ClerkWebhookController.name);

  constructor(private readonly authSync: AuthSyncService) {}

  @Public()
  @Post()
  @HttpCode(200)
  async handleWebhook(
    @Req() req: any,
    @Headers('svix-id') svixId?: string,
    @Headers('svix-timestamp') svixTimestamp?: string,
    @Headers('svix-signature') svixSignature?: string
  ) {
    const secret = process.env.CLERK_WEBHOOK_SECRET;
    if (!secret) {
      throw new BadRequestException('CLERK_WEBHOOK_SECRET is not configured');
    }
    if (!svixId || !svixTimestamp || !svixSignature) {
      throw new BadRequestException('Missing required Svix signature headers');
    }

    const rawPayload = req.rawBody
      ? Buffer.isBuffer(req.rawBody)
        ? req.rawBody.toString('utf8')
        : String(req.rawBody)
      : JSON.stringify(req.body || {});

    const valid = verifyClerkWebhookSignature(
      rawPayload,
      {
        'svix-id': svixId,
        'svix-timestamp': svixTimestamp,
        'svix-signature': svixSignature,
      },
      secret
    );
    if (!valid) {
      throw new BadRequestException('Invalid webhook signature');
    }

    const event = JSON.parse(rawPayload) as { type: string; data: Record<string, any> };
    const { type, data } = event;
    this.logger.log(`Processed verified Clerk webhook: ${type}`);

    switch (type) {
      case 'user.created':
      case 'user.updated': {
        const primaryEmail =
          data.email_addresses?.find((e: any) => e.id === data.primary_email_address_id)
            ?.email_address ||
          data.email_addresses?.[0]?.email_address ||
          `${data.id}@clerk.local`;
        const fullName = [data.first_name, data.last_name].filter(Boolean).join(' ') || null;
        await this.authSync.upsertUser({
          clerkUserId: data.id,
          email: primaryEmail,
          fullName,
          sendWelcomeIfNew: type === 'user.created',
        });
        break;
      }
      case 'user.deleted':
        if (data.id) await this.authSync.deleteUser(data.id);
        break;
      case 'organization.created':
      case 'organization.updated':
        await this.authSync.upsertOrganization({
          clerkOrgId: data.id,
          name: data.name || 'Revolus Organization',
        });
        break;
      case 'organization.deleted':
        if (data.id) await this.authSync.deleteOrganization(data.id);
        break;
      case 'organizationMembership.created':
      case 'organizationMembership.updated':
        await this.authSync.upsertMembership({
          clerkOrgId: data.organization?.id,
          clerkUserId: data.public_user_data?.user_id,
          role: data.role,
          emailFallback: data.public_user_data?.identifier,
          orgNameFallback: data.organization?.name,
        });
        break;
      case 'organizationMembership.deleted':
        await this.authSync.deleteMembership(
          data.organization?.id,
          data.public_user_data?.user_id
        );
        break;
      default:
        break;
    }

    return { received: true, type };
  }
}
