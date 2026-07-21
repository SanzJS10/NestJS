import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { CreateUserDto } from '../users/dto/create-user.dto';
import type { IUser } from '../types';
import { JwtAuthGuard } from './jwt-auth.guard';
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('registr')
  registr(@Body() createUserDto: CreateUserDto) {
    return this.authService.validate(
      createUserDto.username,
      createUserDto.password,
    );
  }

  @Post('login')
  login(@Body() user: IUser) {
    return this.authService.login(user);
  }

  @Get('profile')
  @UseGuards(JwtAuthGuard)
  profile() {
    return 'secret profile';
  }
}
