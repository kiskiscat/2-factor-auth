import {
	ConflictException,
	Inject,
	Injectable,
	InternalServerErrorException,
} from '@nestjs/common';
import { Request } from 'express';

import { User } from '../../prisma/types.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { UsersService } from '../user/user.service.js';

import type { RegisterDto } from './dto/register.dto.js';

@Injectable()
export class AuthService {
	constructor(
		@Inject(PrismaService) private readonly prismaService: PrismaService,
		@Inject(UsersService) private readonly userService: UsersService,
	) {}

	private async saveSession(request: Request, user: User) {
		return new Promise<User>((resolve, reject) => {
			request.session.userId = user.id;

			request.session.save(error => {
				if (error) {
					const newException = new InternalServerErrorException(
						'Не удалось сохранить сессию, проверьте правильно ли настроены параметры сессии',
					);

					return reject(newException);
				}

				resolve(user);
			});
		});
	}

	public async register(request: Request, body: RegisterDto): Promise<User> {
		const user = await this.userService.finByEmail(body.email);

		if (user) {
			throw new ConflictException(
				'Регистрация не удалась. Пользователь с таким email уже существует',
			);
		}

		const { displayName, email, password } = body;
		const authMethod =
			this.prismaService.enums.public.UserAuthMethod.members.CREDENTIALS;
		const rawPassword = password;
		const isVerified = false;
		const picture = '';
		const newUser = await this.userService.create({
			authMethod,
			displayName,
			email,
			isVerified,
			picture,
			rawPassword,
		});

		return this.saveSession(request, newUser);
	}

	public async login() {}

	public async logout() {}
}
