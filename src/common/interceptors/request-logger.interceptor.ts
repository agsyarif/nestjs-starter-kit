import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
  Logger
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { tap, catchError } from 'rxjs/operators';
import { Request, Response } from 'express';
import { throwError } from 'rxjs';

@Injectable()
export class RequestLoggerInterceptor implements NestInterceptor {
  private readonly logger = new Logger('HTTP');
  private readonly isDevelopment = process.env.NODE_ENV !== 'production';


  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const request = context.switchToHttp().getRequest<Request>();
    const response = context.switchToHttp().getResponse<Response>();
    const { method, originalUrl, ip } = request;
    const userAgent = request.get('user-agent') || '';
    const startTime = Date.now();

    // Log incoming request
    this.logger.debug(
      `→ ${method} ${originalUrl} from ${ip}`
    );

    return next.handle().pipe(
      tap({
        next: (data) => {
          const responseTime = Date.now() - startTime;
          const { statusCode } = response;
          
          // Format log message
          const logMessage = this.formatLogMessage(
            method,
            originalUrl,
            statusCode,
            responseTime
          );
          
          // Gunakan logger.log untuk success responses
          if (statusCode >= 400) {
            this.logger.warn(logMessage);
          } else {
            this.logger.log(logMessage);
          }
        },
        error: (error) => {
          const responseTime = Date.now() - startTime;
          const statusCode = error?.status || 500;
          
          this.logger.error(
            `← ${method} ${originalUrl} ${statusCode} - ${responseTime}ms - ${error.message}`
          );
        }
      }),
      catchError((error) => {
        const responseTime = Date.now() - startTime;
        const statusCode = error?.status || 500;
        
        this.logger.error(
          `✗ ${method} ${originalUrl} ${statusCode} - ${responseTime}ms`,
          error.stack
        );
        
        return throwError(() => error);
      })
    );
  }

  private formatLogMessage(
    method: string,
    url: string,
    statusCode: number,
    responseTime: number
  ): string {
    if (this.isDevelopment) {
      const statusColor = this.getStatusColor(statusCode);
      const resetColor = '\x1b[0m';
      return `${statusColor}← ${method} ${url} ${statusCode}${resetColor} - ${responseTime}ms`;
    }
    
    // Production: tanpa ANSI codes
    return `← ${method} ${url} ${statusCode} - ${responseTime}ms`;
  }

  private getStatusColor(statusCode: number): string {
    if (statusCode >= 500) return '\x1b[31m'; // Red
    if (statusCode >= 400) return '\x1b[33m'; // Yellow
    if (statusCode >= 300) return '\x1b[36m'; // Cyan
    return '\x1b[32m'; // Green
  }

  // intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
  //   // Only log in development mode

  //   if (process.env.NODE_ENV === 'production') {
  //     return next.handle();
  //   }

  //   const request = context.switchToHttp().getRequest<Request>();
  //   const response = context.switchToHttp().getResponse<Response>();
  //   const { method, originalUrl, ip } = request;
  //   const userAgent = request.get('user-agent') || '';
  //   const startTime = Date.now();

  //   // Log request
  //   this.logger.log(
  //     `→ ${method} ${originalUrl} - ${ip} - ${userAgent}`
  //   );

  //   return next.handle().pipe(
  //     tap({
  //       next: (data) => {
  //         const responseTime = Date.now() - startTime;
  //         const { statusCode } = response;
          
  //         // Color code based on status
  //         const statusColor = 
  //           statusCode >= 500 ? '\x1b[31m' : // Red for 5xx
  //           statusCode >= 400 ? '\x1b[33m' : // Yellow for 4xx
  //           statusCode >= 300 ? '\x1b[36m' : // Cyan for 3xx
  //           '\x1b[32m'; // Green for 2xx
          
  //         const resetColor = '\x1b[0m';
          
  //         this.logger.log(
  //           `${statusColor}← ${method} ${originalUrl} ${statusCode}${resetColor} - ${responseTime}ms`
  //         );
  //       },
  //       error: (error) => {
  //         const responseTime = Date.now() - startTime;
  //         const statusCode = error?.status || 500;
          
  //         this.logger.error(
  //           `← ${method} ${originalUrl} ${statusCode} - ${responseTime}ms - ${error.message}`
  //         );
  //       }
  //     })
  //   );
  // }
}