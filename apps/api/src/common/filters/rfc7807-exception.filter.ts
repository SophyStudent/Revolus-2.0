import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { randomUUID } from 'crypto';
import { ZodError } from 'zod';

@Catch()
export class Rfc7807ExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(Rfc7807ExceptionFilter.name);

  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const request = ctx.getRequest();
    const response = ctx.getResponse();

    const traceId =
      (request?.headers?.['x-request-id'] as string | undefined) || `req_${randomUUID().slice(0, 8)}`;
    const instance = request?.url || '/';

    let status = HttpStatus.INTERNAL_SERVER_ERROR;
    let title = 'Internal Server Error';
    let detail = 'An unexpected error occurred';
    let type = 'https://revolus.com/errors/internal-error';
    let errors: Array<{ path: string; message: string }> | undefined;

    if (exception instanceof ZodError) {
      status = HttpStatus.BAD_REQUEST;
      title = 'Validation Error';
      detail = 'One or more request fields failed schema validation';
      type = 'https://revolus.com/errors/validation-error';
      errors = exception.issues.map((issue) => ({
        path: issue.path.join('.') || 'body',
        message: issue.message,
      }));
    } else if (exception instanceof HttpException) {
      status = exception.getStatus();
      const body = exception.getResponse();
      title = HttpStatus[status] || exception.name;
      type = `https://revolus.com/errors/http-${status}`;
      if (typeof body === 'string') {
        detail = body;
      } else if (body && typeof body === 'object') {
        const obj = body as Record<string, any>;
        detail = Array.isArray(obj.message) ? obj.message.join('; ') : obj.message || exception.message;
        if (Array.isArray(obj.errors)) {
          errors = obj.errors;
        }
      }
    } else if (exception instanceof Error) {
      this.logger.error(`[${traceId}] Unhandled error on ${instance}: ${exception.message}`);
      if (process.env.NODE_ENV !== 'production') {
        detail = exception.message;
      }
    }

    const payload: Record<string, any> = {
      type,
      title,
      status,
      detail,
      instance,
      traceId,
    };
    if (errors) {
      payload.errors = errors;
    }

    if (typeof response.code === 'function') {
      response.code(status).header('content-type', 'application/problem+json').send(payload);
    } else {
      response.status(status).setHeader('Content-Type', 'application/problem+json').json(payload);
    }
  }
}
