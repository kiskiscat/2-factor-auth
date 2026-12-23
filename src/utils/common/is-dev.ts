import { ConfigService } from '@nestjs/config';
import * as dotenv from 'dotenv';

dotenv.config();

export const isDev = (configService: ConfigService): boolean => {
	const nodeEnvironment = configService.getOrThrow('NODE_ENV');
	const result = nodeEnvironment === 'development';

	return result;
};
