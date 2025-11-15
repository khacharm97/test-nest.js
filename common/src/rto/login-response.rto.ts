import { ApiProperty } from '@nestjs/swagger';
import { UserRto } from './user.rto';

export class LoginResponseRto {
  @ApiProperty({
    description: 'JWT access token',
    example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
  })
  accessToken: string;

  @ApiProperty({
    description: 'User information',
    type: UserRto,
  })
  user: UserRto;
}

