import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';

import { UserModule } from '../user/user.module.js';

import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';

@Module({
	imports: [
		UserModule,
		ConfigModule.forRoot({
			envFilePath: ['.env'],
			isGlobal: true,
		}),
	],
	controllers: [AppController],
	providers: [AppService],
})
export class AppModule {}
