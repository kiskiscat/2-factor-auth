import { Module } from '@nestjs/common';

import { UsersController } from '../user/user.controler.js';
import { UsersService } from '../user/user.service.js';

@Module({
	imports: [],
	controllers: [UsersController],
	providers: [UsersService],
})
export class UserModule {}
