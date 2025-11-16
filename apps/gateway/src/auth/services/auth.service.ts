import {
  Injectable,
  Inject,
  ConflictException,
  UnauthorizedException,
  InternalServerErrorException,
  BadRequestException,
} from '@nestjs/common';
import { ClientProxy, RpcException } from '@nestjs/microservices';
import { firstValueFrom, catchError, throwError } from 'rxjs';
import { RegisterUserDto, LoginUserDto } from '@common/dto';
import { UserRto, LoginResponseRto } from '@common/rto';
import { MESSAGE_PATTERNS } from '@common/constants';

@Injectable()
export class AuthService {
  constructor(@Inject('AUTH_SERVICE') private readonly authClient: ClientProxy) {}

  private handleRpcError(error: any) {
    if (error instanceof RpcException) {
      const rpcError = error.getError();
      if (typeof rpcError === 'object' && rpcError !== null) {
        const status = (rpcError as any).statusCode || (rpcError as any).status;
        const message = (rpcError as any).message || (rpcError as any).error || 'An error occurred';
        if (status === 409) {
          return throwError(() => new ConflictException(message));
        }
        if (status === 400) {
          return throwError(() => new BadRequestException(message));
        }
      }
      if (typeof rpcError === 'string') {
        if (rpcError.includes('already exists') || rpcError.includes('Conflict')) {
          return throwError(() => new ConflictException(rpcError));
        }
        if (rpcError.includes('Invalid credentials') || rpcError.includes('Unauthorized')) {
          return throwError(() => new UnauthorizedException(rpcError));
        }
      }
    }
    const status = error?.statusCode || error?.status;
    if (status && error?.message) {
      if (status === 409) {
        return throwError(() => new ConflictException(error.message));
      }
      if (status === 400) {
        return throwError(() => new BadRequestException(error.message));
      }
    }

    return throwError(
      () =>
        new InternalServerErrorException(error?.message || error?.error || 'Internal server error'),
    );
  }

  async register(registerDto: RegisterUserDto): Promise<UserRto> {
    return firstValueFrom(
      this.authClient
        .send<UserRto>(MESSAGE_PATTERNS.AUTH.REGISTER_USER, registerDto)
        .pipe(catchError((error) => this.handleRpcError(error))),
    );
  }

  async getUsers(): Promise<UserRto[]> {
    return firstValueFrom(
      this.authClient
        .send<UserRto[]>(MESSAGE_PATTERNS.AUTH.GET_USERS, {})
        .pipe(catchError((error) => this.handleRpcError(error))),
    );
  }

  async login(loginDto: LoginUserDto): Promise<LoginResponseRto> {
    return firstValueFrom(
      this.authClient
        .send<LoginResponseRto>(MESSAGE_PATTERNS.AUTH.LOGIN, loginDto)
        .pipe(catchError((error) => this.handleRpcError(error))),
    );
  }
}
