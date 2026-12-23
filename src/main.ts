import { ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { RedisStore } from 'connect-redis';
import cookieParser from 'cookie-parser';
import expressSession from 'express-session';
import { Redis } from 'ioredis';
import ms, { StringValue } from 'ms';
import 'reflect-metadata';

import { AppModule } from './endpoints/app.module.js';
import { parseBoolean } from './utils/common/parse-boolean.js';

async function bootstrap() {
	const app = await NestFactory.create(AppModule);
	const config = app.get(ConfigService);

	const redisUri = config.getOrThrow<string>('REDIS_URI');
	const cookiesSecret = config.getOrThrow<string>('COOKIES_SECRET');
	const port = config.getOrThrow<string>('APPLICATION_PORT');
	const url = config.getOrThrow<string>('APPLICATION_URL');
	const allowedOrigin = config.getOrThrow<string>('ALLOWED_ORIGIN');
	const sessionSecret = config.getOrThrow<string>('SESSION_SECRET');
	const sessionName = config.getOrThrow<string>('SESSION_NAME');
	const sessionDomain = config.getOrThrow<string>('SESSION_DOMAIN');
	const sessionMaxAge = config.getOrThrow<StringValue>('SESSION_MAX_AGE');
	const sessionHttpOnly = config.getOrThrow<string>('SESSION_HTTP_ONLY');
	const sessionSecure = config.getOrThrow<string>('SESSION_SECURE');
	const sessionFolder = config.getOrThrow<string>('SESSION_FOLDER');

	const maxAge = ms(sessionMaxAge);
	const httpOnly = parseBoolean(sessionHttpOnly);
	const secure = parseBoolean(sessionSecure);

	console.log('RAW ENV:', process.env.REDIS_URI);
	console.log('REDIS_USER:', process.env.REDIS_USER);
	const redis = new Redis(redisUri);
	const redisStore = new RedisStore({
		client: redis,
		prefix: sessionFolder,
	});

	const cookieParserMiddleware = cookieParser(cookiesSecret);
	const expressSessionMiddleware = expressSession({
		secret: sessionSecret,
		name: sessionName,
		resave: true,
		saveUninitialized: false,
		cookie: {
			domain: sessionDomain,
			maxAge,
			httpOnly,
			secure,
			sameSite: 'lax',
		},
		store: redisStore,
	});
	// const validationPipe = new ValidationPipe({ transform: true });

	app.use(cookieParserMiddleware);
	app.use(expressSessionMiddleware);
	// app.useGlobalPipes(validationPipe);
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
