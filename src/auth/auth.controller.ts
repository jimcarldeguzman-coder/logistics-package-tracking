import {
  Controller,
  Post,
  Body,
  Get,
  UseGuards,
  Request,
} from '@nestjs/common';

import { AuthService } from './auth.service';
import { JwtAuthGuard } from './jwt-auth.guard';

@Controller('api/v1/auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
  ) {}

  @Post('register')
  register(
    @Body()
    data: {
      fullName: string;
      email: string;
      password: string;
    },
  ) {
    return this.authService.register(data);
  }

  @Post('login')
  login(
    @Body()
    data: {
      email: string;
      password: string;
    },
  ) {
    return this.authService.login(
      data.email,
      data.password,
    );
  }

  @Get('me')
  @UseGuards(JwtAuthGuard)
  getProfile(@Request() req: any) {
    return {
      message: 'Authenticated successfully',
      user: req.user,
    };
  }
}