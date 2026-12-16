export class ApiError extends Error {
  readonly status: number;
  readonly code: string;
  readonly details?: unknown;

  constructor(status: number, message: string, code = 'error', details?: unknown) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
    this.details = details;
  }

  static unauthorized(message = 'Necesitas iniciar sesión para ver esto.') {
    return new ApiError(401, message, 'unauthorized');
  }

  static forbidden(message = 'Tu plan actual no da acceso a este contenido.') {
    return new ApiError(403, message, 'forbidden');
  }

  static notFound(message = 'No hemos encontrado ese recurso.') {
    return new ApiError(404, message, 'not_found');
  }

  static badRequest(message: string, details?: unknown) {
    return new ApiError(400, message, 'bad_request', details);
  }
}
