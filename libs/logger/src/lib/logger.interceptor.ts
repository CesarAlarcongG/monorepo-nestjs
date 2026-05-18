import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
  Logger,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';

@Injectable()
export class LoggerInterceptor implements NestInterceptor {
  private readonly logger = new Logger('HTTP');

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const ctx = context.switchToHttp();
    const request = ctx.getRequest();

    const { method, url } = request;

    const contenido = JSON.stringify(request.body);

    this.logger.log(` Iniciando ${method} ${url}`);

    if (contenido) this.logger.log(` Lo que se envio es ${contenido} `);

    return next.handle().pipe(
      tap(() => {
        this.logger.log(` Finalizado`);
      }),
    );
  }
}
