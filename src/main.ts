import { ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import cookieParser from 'cookie-parser';
import 'reflect-metadata';

import { AppModule } from './entities/app/app.module.js';

async function bootstrap() {
	const app = await NestFactory.create(AppModule);
	const config = app.get(ConfigService);

	const cookieSecret = config.getOrThrow<string>('COOKIE_SECRET');
	const port = config.getOrThrow<string>('APPLICATION_PORT');
	const url = config.getOrThrow<string>('APPLICATION_URL');
	const allowedOrigin = config.getOrThrow<string>('ALLOWED_ORIGIN');

	const cookieParserMiddleware = cookieParser(cookieSecret);
	const validationPipe = new ValidationPipe({ transform: true });

	app.use(cookieParserMiddleware);
	app.useGlobalPipes(validationPipe);
	app.enableCors({
		origin: allowedOrigin,
		credentials: true,
		exposedHeaders: ['set-cookie'],
	});

	await app.listen(port);
	console.log(`Server running at ${url}`);
}

bootstrap().catch(error => {
	console.error('Failed to start server', error);
	process.exit(1);
});
