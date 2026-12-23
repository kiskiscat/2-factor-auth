import { Inject, Injectable } from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class UsersService {
	constructor(
		@Inject(PrismaService) private readonly prisma: PrismaService,
	) {}

	async listUsers() {
		return this.prisma.models.User.all();
	}
}
