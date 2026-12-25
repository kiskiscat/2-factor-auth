import { Module } from '@nestjs/common';

import { UsersService } from '../user/user.service.js';

import { AuthController } from './auth.controler.js';
import { AuthService } from './auth.service.js';

@Module({
	imports: [],
	controllers: [AuthController],
	providers: [AuthService, UsersService],
})
export class AuthModule {}
