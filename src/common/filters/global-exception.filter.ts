import {
    ExceptionFilter,
    Catch,
    ArgumentsHost,
    HttpException,
    HttpStatus,
    Logger,
    ConflictException,
    UnauthorizedException,
    ForbiddenException,
    BadRequestException,
} from '@nestjs/common';
import { Request, Response } from 'express';

interface ErrorResponse {
    statusCode: number;
    message: string;
    error?: string;
    details?: any;
    timestamp: string;
    path: string;
}

@Catch()
export class GlobalExceptionFilter implements ExceptionFilter {
    private readonly logger = new Logger(GlobalExceptionFilter.name);

    catch(exception: unknown, host: ArgumentsHost) {
        const ctx = host.switchToHttp();
        const response = ctx.getResponse<Response>();
        const request = ctx.getRequest<Request>();

        const errorResponse: ErrorResponse = {
            statusCode: HttpStatus.INTERNAL_SERVER_ERROR,
            message: 'Internal Server Error',
            timestamp: new Date().toISOString(),
            path: request.url,
        };

        if (exception instanceof HttpException) {
            errorResponse.statusCode = exception.getStatus();
            const exceptionResponse = exception.getResponse();

            errorResponse.message =
                typeof exceptionResponse === 'string'
                    ? exceptionResponse
                    : (exceptionResponse as any).message || 'Error occurred';

            if (exception instanceof BadRequestException && Array.isArray((exceptionResponse as any).message)) {
                errorResponse.details = (exceptionResponse as any).message;
                errorResponse.error = 'Validation Error';
            }
        }

        // Map generic domain errors by name patterns (e.g., *NotFound, *AlreadyExists)
        else if (exception instanceof Error && /NotFound$/.test((exception as Error).name)) {
            errorResponse.statusCode = HttpStatus.NOT_FOUND;
            errorResponse.message = exception instanceof Error ? exception.message : 'Resource not found';
        }
        else if (exception instanceof Error && /AlreadyExists$/.test((exception as Error).name)) {
            errorResponse.statusCode = HttpStatus.CONFLICT;
            errorResponse.message = exception instanceof Error ? exception.message : 'Resource already exists';
        }

        else if (exception instanceof Error && 'code' in exception) {
            const prismaError = exception as any;
            
            if (prismaError.code === 'P2002') {
                errorResponse.statusCode = HttpStatus.CONFLICT;
                errorResponse.message = 'Resource already exists';
                if (prismaError.meta?.target) {
                    errorResponse.details = `Duplicate value for field(s): ${prismaError.meta.target.join(', ')}`;
                }
            }
            else if (prismaError.code === 'P2025') {
                errorResponse.statusCode = HttpStatus.NOT_FOUND;
                errorResponse.message = prismaError.meta?.cause || 'Record not found';
            }
            else if (prismaError.code === 'P2003') {
                errorResponse.statusCode = HttpStatus.BAD_REQUEST;
                errorResponse.message = 'Cannot delete or update: referenced by other records';
                if (prismaError.meta?.field_name) {
                    errorResponse.details = `Foreign key constraint failed on field: ${prismaError.meta.field_name}`;
                }
            }
            else if (prismaError.code === 'P2005' || prismaError.code === 'P2006') {
                errorResponse.statusCode = HttpStatus.BAD_REQUEST;
                errorResponse.message = 'Invalid value for field';
                if (prismaError.meta?.field_name) {
                    errorResponse.details = `Invalid value for field: ${prismaError.meta.field_name}`;
                }
            }
            else if (prismaError.code === 'P2000') {
                errorResponse.statusCode = HttpStatus.BAD_REQUEST;
                errorResponse.message = 'Data validation error';
                if (prismaError.meta?.message) {
                    errorResponse.details = prismaError.meta.message;
                }
            }
            else {
                errorResponse.statusCode = HttpStatus.BAD_REQUEST;
                errorResponse.message = 'Database error occurred';
                if (process.env.NODE_ENV === 'development') {
                    errorResponse.details = prismaError.message;
                }
            }
        }
        else if (exception instanceof UnauthorizedException) {
            errorResponse.statusCode = HttpStatus.UNAUTHORIZED;
            errorResponse.message = 'Unauthorized';
        } else if (exception instanceof ForbiddenException) {
            errorResponse.statusCode = HttpStatus.FORBIDDEN;
            errorResponse.message = 'Forbidden: Insufficient permissions';
        }
        else if (exception instanceof ConflictException) {
            errorResponse.statusCode = HttpStatus.CONFLICT;
            errorResponse.message = exception.message || 'Conflict: Resource already exists';
        }
        else if (exception instanceof Error && exception.name === 'TenantNotFound') {
            errorResponse.statusCode = HttpStatus.NOT_FOUND;
            errorResponse.message = exception.message;
        }
        else {
            this.logger.error(`Unhandled exception: ${exception}`);
            if (process.env.NODE_ENV === 'development') {
                errorResponse.details = exception instanceof Error ? exception.stack : exception;
            }
        }

        response.status(errorResponse.statusCode).json(errorResponse);
    }
}