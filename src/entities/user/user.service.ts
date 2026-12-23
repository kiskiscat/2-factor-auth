import { Injectable } from '@nestjs/common';

@Injectable()
export class UsersService {
	constructor() {}

	async start() {
		return 'Hello from user service';
	}
}
