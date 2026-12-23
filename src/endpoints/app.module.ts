import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';

import { PrismaModule } from './prisma/prisma.module.js';
import { UserModule } from './user/user.module.js';

const IS_DEV = process.env.NODE_ENV!;

@Module({
	imports: [
		ConfigModule.forRoot({
			envFilePath: ['.env'],
			isGlobal: true,
			expandVariables: true,
			ignoreEnvVars: !IS_DEV,
		}),
		UserModule,
		PrismaModule,
	],
	controllers: [],
	providers: [],
})
export class AppModule {}
