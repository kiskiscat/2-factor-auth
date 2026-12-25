import { Inject, Injectable, type OnModuleDestroy } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

import { createDb, type Database } from '../../prisma/db.js';

@Injectable()
export class PrismaService implements OnModuleDestroy {
	private readonly database: Database;

	constructor(@Inject(ConfigService) config: ConfigService) {
		const postgresUri = config.getOrThrow<string>('POSTGRES_URI');

		this.database = createDb(postgresUri);
	}

	get models() {
		return this.database.orm.public;
	}

	get enums() {
		return this.database.enums;
	}

	async onModuleDestroy() {
		await this.database.close();
	}
}
