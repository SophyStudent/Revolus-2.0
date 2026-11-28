import { Injectable, Logger } from '@nestjs/common';
import { Resend } from 'resend';

export interface EmailSendResult {
  sent: boolean;
  id?: string;
  reason?: string;
}

@Injectable()
export class EmailService {
  private readonly logger = new Logger(EmailService.name);
  private readonly resend: Resend | null;
  private readonly fromEmail: string;

  constructor() {
    const apiKey = process.env.RESEND_API_KEY?.trim();
    this.fromEmail = process.env.RESEND_FROM_EMAIL?.trim() || 'onboarding@resend.dev';
    this.resend = apiKey ? new Resend(apiKey) : null;
    if (!this.resend) {
      this.logger.warn('RESEND_API_KEY not configured; transactional emails will be skipped.');
    }
  }

  private async send(to: string, subject: string, html: string): Promise<EmailSendResult> {
    if (!this.resend) {
      return { sent: false, reason: 'RESEND_API_KEY missing' };
    }
    try {
      const { data, error } = await this.resend.emails.send({
        from: `Revolus <${this.fromEmail}>`,
        to,
        subject,
        html,
      });
      if (error) {
        this.logger.error(`Resend error sending "${subject}" to ${to}: ${error.message}`);
        return { sent: false, reason: error.message };
      }
      return { sent: true, id: data?.id };
    } catch (err: any) {
      this.logger.error(`Failed sending "${subject}" to ${to}: ${err?.message || err}`);
      return { sent: false, reason: err?.message || 'unknown' };
    }
  }

  async sendWelcomeEmail(to: string, fullName?: string | null): Promise<EmailSendResult> {
    const greeting = fullName ? `Hi ${fullName},` : 'Welcome to Revolus 2.0,';
    const appUrl = process.env.APP_URL || 'http://localhost:3000';
    return this.send(
      to,
      'Welcome to Revolus 2.0 — Set up your first SEO Studio',
      `<div style="font-family:Inter,Arial,sans-serif;background:#0A0C10;color:#F8FAFC;padding:32px;border-radius:8px;max-width:560px">
        <h2 style="margin:0 0 12px;font-size:20px;color:#FFFFFF;">${greeting}</h2>
        <p style="color:#CBD5E1;line-height:1.6;">Your Revolus 2.0 account is ready. Complete your 3-step onboarding to unlock Studio 1 (Market Radar), deep technical audits, 1-click fixes, and AI Search (GEO) tracking.</p>
        <a href="${appUrl}/onboarding" style="display:inline-block;margin-top:16px;padding:10px 18px;background:#FFFFFF;color:#0A0C10;text-decoration:none;border-radius:6px;font-weight:600;">Start Onboarding</a>
      </div>`
    );
  }

  async sendWorkspaceInviteEmail(
    to: string,
    inviterName: string,
    workspaceName: string,
    role: string,
    inviteUrl: string
  ): Promise<EmailSendResult> {
    return this.send(
      to,
      `${inviterName} invited you to ${workspaceName} on Revolus 2.0`,
      `<div style="font-family:Inter,Arial,sans-serif;background:#0A0C10;color:#F8FAFC;padding:32px;border-radius:8px;max-width:560px">
        <h2 style="margin:0 0 12px;font-size:20px;color:#FFFFFF;">You're invited to ${workspaceName}</h2>
        <p style="color:#CBD5E1;line-height:1.6;"><strong>${inviterName}</strong> invited you to collaborate in Revolus 2.0 as <strong>${role}</strong>.</p>
        <a href="${inviteUrl}" style="display:inline-block;margin-top:16px;padding:10px 18px;background:#FFFFFF;color:#0A0C10;text-decoration:none;border-radius:6px;font-weight:600;">Accept Invitation</a>
      </div>`
    );
  }

  async sendSecurityNoticeEmail(to: string, summary: string): Promise<EmailSendResult> {
    return this.send(
      to,
      'Revolus Security Notice',
      `<div style="font-family:Inter,Arial,sans-serif;background:#0A0C10;color:#F8FAFC;padding:32px;border-radius:8px;max-width:560px">
        <h2 style="margin:0 0 12px;font-size:18px;color:#FFFFFF;">Security Activity Detected</h2>
        <p style="color:#CBD5E1;line-height:1.6;">${summary}</p>
        <p style="color:#94A3B8;font-size:12px;margin-top:16px;">If this wasn't you, reset your password and revoke active sessions immediately.</p>
      </div>`
    );
  }
}
