import { ConfigService } from '@nestjs/config';

export const isDev = (configService: ConfigService): boolean => {
	const nodeEnvironment = configService.getOrThrow('NODE_ENV');
	const result = nodeEnvironment === 'development';

	return result;
};
