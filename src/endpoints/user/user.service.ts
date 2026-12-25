import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { hash } from 'argon2';

import { UserWithAccounts } from '../../prisma/types.js';
import { PrismaService } from '../prisma/prisma.service.js';

import { Create } from './user.types.js';

@Injectable()
export class UsersService {
	constructor(
		@Inject(PrismaService) private readonly prismaService: PrismaService,
	) {}

	async listUsers() {
		return this.prismaService.models.User.all();
	}

	public finById(id: string): Promise<UserWithAccounts | null> {
		const user = this.prismaService.models.User.include('accounts').first({
			id,
		});

		if (!user) {
			throw new NotFoundException(
				'Пользователь не найден, проверьте пожалуйста введённые данные',
			);
		}

		return user;
	}

	finByEmail(email: string): Promise<UserWithAccounts | null> {
		const user = this.prismaService.models.User.include('accounts').first({
			email,
		});

		if (!user) {
			throw new NotFoundException(
				'Пользователь не найден, проверьте пожалуйста введённые данные',
			);
		}

		return user;
	}

	public async create({
		authMethod,
		displayName,
		email,
		isVerified,
		picture,
		rawPassword,
	}: Create): Promise<UserWithAccounts> {
		const password = rawPassword ? await hash(rawPassword) : '';
		const user = this.prismaService.models.User.include('accounts').create({
			authMethod,
			displayName,
			email,
			picture,
			password,
			isVerified,
		});

		return user;
	}
}
