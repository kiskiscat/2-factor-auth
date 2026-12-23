import { Injectable } from '@nestjs/common';

import { db } from '../../prisma/db.js';
import { getAllUsers } from '../../prisma/users.js';

@Injectable()
export class PrismaService {
	readonly db = db;

	listUsers() {
		return getAllUsers();
	}
}
