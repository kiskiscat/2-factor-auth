import {
	Body,
	Controller,
	HttpCode,
	HttpStatus,
	Inject,
	Post,
	Req,
} from '@nestjs/common';
import type { Request } from 'express';

import type { User } from '../../prisma/types.js';

import { AuthService } from './auth.service.js';
import { type RegisterDto, registerSchema } from './dto/register.dto.js';

@Controller('/auth')
export class AuthController {
	constructor(
		@Inject(AuthService) private readonly authService: AuthService,
	) {}

	@Post('/register')
	@HttpCode(HttpStatus.OK)
	register(
		@Req() request: Request,
		@Body({ schema: registerSchema }) body: RegisterDto,
	): Promise<User> {
		return this.authService.register(request, body);
	}
}
