import { Injectable, Inject } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom, timeout, catchError, of } from 'rxjs';
import { Connection } from 'mongoose';
import { InjectConnection } from '@nestjs/mongoose';
import { MESSAGE_PATTERNS } from '@common/constants';

@Injectable()
export class HealthService {
  constructor(
    @Inject('AUTH_SERVICE') private readonly authClient: ClientProxy,
    @InjectConnection() private readonly connection: Connection,
  ) {}

  async checkAuthService(): Promise<boolean> {
    try {
      const result = await firstValueFrom(
        this.authClient.send(MESSAGE_PATTERNS.AUTH.HEALTH_CHECK, {}).pipe(
          timeout(3000),
          catchError(() => of(null)),
        ),
      );
      return result !== null && result.status === 'ok';
    } catch {
      return false;
    }
  }

  async checkDatabase(): Promise<boolean> {
    try {
      return this.connection.readyState === 1;
    } catch {
      return false;
    }
  }

  async checkHealth(): Promise<{ status: string; services: Record<string, boolean> }> {
    const [authService, database] = await Promise.all([
      this.checkAuthService(),
      this.checkDatabase(),
    ]);

    const allHealthy = authService && database;
    return {
      status: allHealthy ? 'healthy' : 'unhealthy',
      services: {
        authService,
        database,
      },
    };
  }
}

