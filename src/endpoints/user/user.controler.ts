import { Controller, Get, Inject, Post } from '@nestjs/common';

import { UsersService } from './user.service.js';

@Controller('/users')
export class UsersController {
	constructor(
		@Inject(UsersService) private readonly usersService: UsersService,
	) {}

	@Get()
	finById() {
		return this.usersService.listUsers();
	}

	@Get()
	finByEmail() {
		return this.usersService.listUsers();
	}

	@Post()
	create() {
		return this.usersService.listUsers();
	}
}
