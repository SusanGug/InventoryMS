export interface SuccessResponseOptions {
  code?: number;
  message?: string;
  data?: any;
  actions?: any[];
}

export function successResponse({
  code = 200,
  message = 'Request successful',
  data = null,
  actions = [],
}: SuccessResponseOptions) {
  return {
    status: 'success',
    code,
    message,
    data,
    actions: actions.length > 0 ? actions : undefined,
  };
}
