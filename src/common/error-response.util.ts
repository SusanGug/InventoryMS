import { HttpException } from '@nestjs/common';

export interface ErrorResponseOptions {
  code?: number;
  message: string;
  reason?: string;
  actions?: any[];
}

export function errorResponse({
  code = 400,
  message,
  reason,
  actions = [],
}: ErrorResponseOptions): never {
  throw new HttpException({
    status: 'error',
    code,
    message,
    reason: reason || message,
    actions: actions.length > 0 ? actions : undefined,
  }, code);
}
