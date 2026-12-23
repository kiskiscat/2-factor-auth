import { Inject, Injectable, type OnModuleDestroy } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

import { createDb, type Database } from '../../prisma/db.js';

@Injectable()
export class PrismaService implements OnModuleDestroy {
	private readonly db: Database;

	constructor(@Inject(ConfigService) config: ConfigService) {
		const postgresUri = config.getOrThrow<string>('POSTGRES_URI');

		this.db = createDb(postgresUri);
	}

	get models() {
		return this.db.orm.public;
	}

	async onModuleDestroy() {
		await this.db.close();
	}
}
