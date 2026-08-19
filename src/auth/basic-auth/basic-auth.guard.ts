import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Observable } from 'rxjs';

@Injectable()
export class BasicAuthGuard implements CanActivate {
  constructor(private readonly configService: ConfigService){}
  canActivate(
    context: ExecutionContext,
  ): boolean | Promise<boolean> | Observable<boolean> {

    const request = context.switchToHttp().getRequest()
    if (!request.headers.authorization) {
      return false;
    }
    if (request.headers.authorization.startsWith("Basic ")) {
      const base64String = request.headers.authorization.split(" ");
      const decoded = Buffer.from(base64String[1], 'base64').toString('utf-8');
      const [usuario, senha] = decoded.split(":");
      if (usuario === this.configService.get('USER_TEST') && senha === this.configService.get('PASSWORD_TEST')) {
        return true
      } else {
        return false
      }
    }
    return false
  }
}
