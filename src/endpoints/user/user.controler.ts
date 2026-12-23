import { Controller, Get, Inject } from '@nestjs/common';

import { UsersService } from './user.service.js';

@Controller('/users')
export class UsersController {
	constructor(
		@Inject(UsersService) private readonly usersService: UsersService,
	) {}

	@Get()
	listUsers() {
		return this.usersService.listUsers();
	}
}
